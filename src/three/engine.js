// One WebGL renderer draws every 3D object on the page, then copies each frame to that
// object's own 2D canvas. This avoids the browser's limit on WebGL contexts and keeps the
// objects locked to the layout while scrolling.
import {
  AmbientLight, Color, DirectionalLight, Group, OrthographicCamera, PerspectiveCamera,
  PMREMGenerator, Scene, WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { MODELS, paint } from './models.js'

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const items = new Set()
const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 3 }
let renderer, scene, persp, ortho
let frame = 0
let last = 0
let scrollY = window.scrollY
let spin = 0

function init() {
  if (renderer) return
  renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setClearColor(0x000000, 0)
  scene = new Scene()
  scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.4
  scene.add(new AmbientLight(0xffffff, 0.95))
  const key = new DirectionalLight(0xffffff, 1.6)
  key.position.set(-2, 3, 5)
  scene.add(key)
  persp = new PerspectiveCamera(28, 1, 0.1, 50)
  persp.position.z = 6.4
  ortho = new OrthographicCamera(0, 350, 0, -107, -300, 300)
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX
    pointer.y = e.clientY
  }, { passive: true })
}

const easeOutBack = (p) => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2
const easeOut = (p) => 1 - (1 - p) ** 4

window.addEventListener('themechange', () => {
  for (const item of items) {
    item.color = new Color(getComputedStyle(item.box).color)
    item.ready = false // redraw once even when motion is reduced
  }
  wake()
})

function draw(item, now, dt) {
  const { canvas, model, root } = item
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  if (!w || !h) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const W = Math.round(w * dpr)
  const H = Math.round(h * dpr)
  if (canvas.width !== W || canvas.height !== H) {
    canvas.width = W
    canvas.height = H
  }

  const still = reduced.matches
  item.age += dt
  const p = still ? 1 : Math.min(1, item.age / 1.5)
  const t = still ? 0 : now / 1000 + item.phase

  if (item.name !== 'charts') {
    // Objects turn to face the pointer, spin once on hover, and kick when the page scrolls.
    const r = canvas.getBoundingClientRect()
    const dx = Math.max(-1, Math.min(1, (pointer.x - r.left - r.width / 2) / 700))
    const dy = Math.max(-1, Math.min(1, (pointer.y - r.top - r.height / 2) / 500))
    const k = 1 - Math.exp(-dt * 6)
    item.rx += ((still ? 0 : dy * 0.28) - item.rx) * k
    item.ry += ((still ? 0 : dx * 0.75 + spin) - item.ry) * k
    item.turn += (item.turnTo - item.turn) * (1 - Math.exp(-dt * 4))
    root.rotation.set(
      item.rx + Math.sin(t * 0.9) * 0.05,
      item.ry + item.turn + Math.sin(t * 0.7) * 0.16 + (1 - easeOut(p)) * -Math.PI * 1.5,
      0,
    )
    root.scale.setScalar(Math.max(0.001, easeOutBack(p)))
  }
  model.update?.(t, easeOut(p), item.hover)

  paint.color.copy(item.color)
  paint.emissive.copy(item.color)
  root.visible = true
  renderer.setSize(W, H, false)
  renderer.render(scene, item.name === 'charts' ? ortho : persp)
  root.visible = false
  item.ctx.clearRect(0, 0, W, H)
  item.ctx.drawImage(renderer.domElement, 0, 0)
  if (!item.ready) {
    item.ready = true
    item.box.classList.add('is-3d')
  }
}

function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
  last = now
  const v = window.scrollY - scrollY
  scrollY = window.scrollY
  spin += (Math.max(-1.1, Math.min(1.1, v / 45)) - spin) * 0.12
  let any = false
  for (const item of items) {
    if (!item.visible) continue
    any = true
    if (reduced.matches && item.ready) continue
    draw(item, now, dt)
  }
  frame = any ? requestAnimationFrame(loop) : 0
}

function wake() {
  if (!frame) {
    last = performance.now()
    scrollY = window.scrollY
    frame = requestAnimationFrame(loop)
  }
}

export function mount({ name, canvas, box }) {
  init()
  const model = MODELS[name]()
  const root = new Group()
  root.add(model.object)
  root.visible = false
  scene.add(root)
  const item = {
    name, canvas, box, model, color: new Color(getComputedStyle(box).color), root, ctx: canvas.getContext('2d'), visible: false, ready: false, hover: false,
    age: 0, rx: 0, ry: 0, turn: 0, turnTo: 0, phase: items.size * 1.3,
  }
  items.add(item)

  const seen = new IntersectionObserver(([e]) => {
    item.visible = e.isIntersecting
    if (item.visible) wake()
  }, { rootMargin: '0px 0px -4% 0px' })
  seen.observe(box)

  const group = box.closest('[data-icon-group]')
  const enter = () => { item.hover = true; item.turnTo += Math.PI * 2 }
  const leave = () => { item.hover = false }
  group?.addEventListener('pointerenter', enter)
  group?.addEventListener('pointerleave', leave)

  return () => {
    seen.disconnect()
    group?.removeEventListener('pointerenter', enter)
    group?.removeEventListener('pointerleave', leave)
    items.delete(item)
    scene.remove(root)
    root.traverse((o) => o.geometry?.dispose())
    box.classList.remove('is-3d')
  }
}
