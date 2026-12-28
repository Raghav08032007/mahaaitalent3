import {
  BoxGeometry, CatmullRomCurve3, CurvePath, ExtrudeGeometry, Group, LineCurve3, Mesh,
  MeshBasicMaterial, MeshPhysicalMaterial, Path, Shape, SphereGeometry, TorusGeometry, TubeGeometry, Vector3,
} from 'three'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'

export const paint = new MeshPhysicalMaterial({
  color: 0xffd000, emissive: 0xffb800, emissiveIntensity: 0.16, roughness: 0.4, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.25,
})
// Hides what is behind it without being drawn, so a cube reads as solid on any background.
const occluder = new MeshBasicMaterial({ colorWrite: false })

const R = 0.085
const V = (x, y, z = 0) => new Vector3(x, y, z)

const add = (g, geo, x = 0, y = 0, z = 0, mat = paint) => {
  const m = new Mesh(geo, mat)
  m.position.set(x, y, z)
  g.add(m)
  return m
}
const ball = (g, p, r = R) => add(g, new SphereGeometry(r, 16, 12), p.x, p.y, p.z)

/** A round-ended tube through points; smooth curves or straight segments. */
function tube(g, pts, { r = R, closed = false, smooth = false } = {}) {
  let curve
  if (smooth) curve = new CatmullRomCurve3(pts, closed, 'centripetal')
  else {
    curve = new CurvePath()
    const all = closed ? [...pts, pts[0]] : pts
    for (let i = 1; i < all.length; i++) {
      if (all[i].distanceTo(all[i - 1]) > 1e-4) curve.add(new LineCurve3(all[i - 1], all[i]))
    }
  }
  add(g, new TubeGeometry(curve, Math.max(24, pts.length * 5), r, 12, closed))
  if (!closed) { ball(g, pts[0], r); ball(g, pts.at(-1), r) }
}

function roundRect(target, w, h, r) {
  const x = w / 2
  const y = h / 2
  target.moveTo(-x + r, -y)
  target.lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r)
  target.lineTo(x, y - r).quadraticCurveTo(x, y, x - r, y)
  target.lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r)
  target.lineTo(-x, -y + r).quadraticCurveTo(-x, -y, -x + r, -y)
  return target
}

const extrude = (shape, depth, bevel = 0.035) =>
  new ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 16 })
    .translate(0, 0, -depth / 2)

const plate = (w, h, r, d) => extrude(roundRect(new Shape(), w, h, r), d)

function frameGeo(w, h, r, t, d) {
  const s = roundRect(new Shape(), w, h, r)
  s.holes.push(roundRect(new Path(), w - t * 2, h - t * 2, Math.max(0.02, r - t * 0.6)))
  return extrude(s, d)
}

function polygon(pts) {
  const s = new Shape()
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
  s.closePath()
  return s
}

function person(scale = 1) {
  const g = new Group()
  add(g, new TorusGeometry(0.3, R, 14, 40), 0, 0.5, 0)
  const pts = []
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI - (i / 14) * Math.PI
    pts.push(V(Math.cos(a) * 0.62, -0.62 + Math.sin(a) * 0.55))
  }
  tube(g, [...pts, V(0.62, -0.72), V(-0.62, -0.72)], { closed: true })
  g.scale.setScalar(scale)
  return g
}

export const MODELS = {
  laptop() {
    const g = new Group()
    const lid = new Group()
    lid.position.set(0, -0.52, -0.3)
    add(lid, frameGeo(1.75, 1.2, 0.14, 0.13, 0.05), 0, 0.62, 0)
    g.add(lid)
    const base = add(g, plate(2.3, 0.85, 0.12, 0.07), 0, -0.62, 0.12)
    base.rotation.x = -Math.PI / 2
    g.rotation.x = 0.16
    return { object: g, update: (t, p) => { lid.rotation.x = (1 - p) * 1.5 - 0.12 } }
  },

  cube() {
    const g = new Group()
    const s = 0.62
    const c = [-s, s]
    for (const a of c) for (const b of c) {
      tube(g, [V(-s, a, b), V(s, a, b)])
      tube(g, [V(a, -s, b), V(a, s, b)])
      tube(g, [V(a, b, -s), V(a, b, s)])
    }
    add(g, new BoxGeometry(s * 2, s * 2, s * 2), 0, 0, 0, occluder).renderOrder = -1
    g.rotation.set(0.615, Math.PI / 4, 0)
    const o = new Group()
    o.add(g)
    return { object: o, update: (t, p) => { g.rotation.y = Math.PI / 4 + (1 - p) * 3 } }
  },

  team() {
    const g = new Group()
    const mid = person(1)
    const left = person(0.72)
    const right = person(0.72)
    mid.position.z = 0.25
    g.add(mid, left, right)
    return {
      object: g,
      update: (t, p) => {
        left.position.set(-0.86 * p, -0.14, -0.3)
        right.position.set(0.86 * p, -0.14, -0.3)
        mid.position.y = 0.1 + Math.sin(t * 1.6) * 0.03
      },
    }
  },

  calendar() {
    const g = new Group()
    add(g, frameGeo(1.9, 1.75, 0.2, 0.13, 0.22), 0, -0.05, 0)
    add(g, new BoxGeometry(1.75, 0.12, 0.24), 0, 0.38, 0)
    for (const x of [-0.48, 0.48]) tube(g, [V(x, 0.66, 0.14), V(x, 1.02, 0.14)], { r: 0.1 })
    const days = []
    for (const y of [0.05, -0.32, -0.66]) for (const x of [-0.5, 0, 0.5]) {
      days.push(add(g, plate(0.17, 0.17, 0.03, 0.14), x, y, 0))
    }
    return {
      object: g,
      update: (t, p) => days.forEach((d, i) => {
        d.scale.setScalar(Math.max(0.01, Math.min(1, p * 5 - i * 0.4)))
        d.position.z = Math.max(0, Math.sin(t * 1.8 - i * 0.55)) * 0.14
      }),
    }
  },

  layers() {
    const g = new Group()
    const sheets = [0, 1, 2].map(() => {
      const m = add(g, plate(1.35, 1.35, 0.16, 0.08))
      m.rotation.set(-Math.PI / 2, 0, Math.PI / 4)
      return m
    })
    g.rotation.x = 0.72
    return {
      object: g,
      update: (t, p, hover) => {
        const gap = 0.46 * p + Math.sin(t * 1.4) * 0.03 + (hover ? 0.08 : 0)
        sheets.forEach((m, i) => { m.position.y = (i - 1) * gap })
      },
    }
  },

  handshake() {
    const g = new Group()
    // Outline from Lucide's handshake icon (ISC licence).
    const paths = [
      ['m11 17 2 2a1 1 0 1 0 3-3', 0.12],
      ['m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4', 0.12],
      ['m21 3 1 11h-2', 0.12],
      ['M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3', -0.12],
      ['M3 4h8', -0.12],
    ]
    const hands = [new Group(), new Group()]
    g.add(...hands)
    const xml = `<svg xmlns="http://www.w3.org/2000/svg">${paths.map(([d]) => `<path d="${d}"/>`).join('')}</svg>`
    new SVGLoader().parse(xml).paths.forEach((path, i) => {
      const z = paths[i][1]
      path.subPaths.forEach((s) => {
        const pts = s.getPoints(10).map((q) => V((q.x - 12) / 8.6, -(q.y - 12) / 8.6, z))
        tube(hands[z > 0 ? 0 : 1], pts)
      })
    })
    return {
      object: g,
      update: (t, p) => {
        const away = (1 - p) * 0.9
        const shake = Math.sin(t * 2.4) * 0.035
        hands[0].position.set(away, shake, 0)
        hands[1].position.set(-away, shake, 0)
      },
    }
  },

  target() {
    const g = new Group()
    const outer = add(g, new TorusGeometry(0.98, 0.09, 14, 64))
    const inner = add(g, new TorusGeometry(0.55, 0.09, 14, 48), 0, 0, 0.1)
    add(g, new SphereGeometry(0.17, 24, 16), 0, 0, 0.18)
    const arrow = new Group()
    tube(arrow, [V(0, 0, 0.2), V(0.92, 0.92, 0.75)], { r: 0.075 })
    tube(arrow, [V(0.72, 0.72, 0.63), V(0.76, 1.08, 0.72), V(1.02, 1.3, 0.85)], { r: 0.06 })
    tube(arrow, [V(0.72, 0.72, 0.63), V(1.08, 0.76, 0.72), V(1.3, 1.02, 0.85)], { r: 0.06 })
    g.add(arrow)
    g.scale.setScalar(0.9)
    return {
      object: g,
      update: (t, p) => {
        const away = (1 - p) * 3
        arrow.position.set(away, away, away * 0.6)
        outer.position.z = Math.sin(t * 1.5) * 0.05
        inner.position.z = 0.1 + Math.sin(t * 1.5 - 0.8) * 0.05
      },
    }
  },

  person() {
    const g = person(1.25)
    g.position.y = 0.08
    const o = new Group()
    o.add(g)
    return { object: o }
  },

  bolt() {
    const g = new Group()
    const m = add(g, extrude(polygon([[0.28, 1.1], [-0.72, -0.18], [-0.08, -0.18], [-0.28, -1.1], [0.72, 0.18], [0.08, 0.18]]), 0.26, 0.05))
    return { object: g, update: (t) => { m.scale.setScalar(1 + Math.max(0, Math.sin(t * 2.2)) ** 8 * 0.12) } }
  },

  shield() {
    const g = new Group()
    const right = [V(0, 1.08), V(0.4, 0.88), V(0.86, 0.78), V(0.86, 0.1), V(0.66, -0.5), V(0, -1.05)]
    const pts = [...right, ...right.slice(1, -1).reverse().map((v) => V(-v.x, v.y))]
    tube(g, pts, { closed: true, smooth: true, r: 0.1 })
    const tick = new Group()
    tube(tick, [V(-0.36, 0.02, 0.16), V(-0.08, -0.26, 0.16), V(0.4, 0.3, 0.16)], { r: 0.1 })
    g.add(tick)
    return {
      object: g,
      update: (t, p) => {
        tick.scale.setScalar(Math.max(0.01, Math.min(1, p * 2 - 1)))
        tick.position.z = Math.sin(t * 1.6) * 0.05
      },
    }
  },

  gear() {
    const g = new Group()
    const s = new Shape()
    const teeth = 8
    for (let i = 0; i < teeth * 4; i++) {
      const a = ((i - 0.5) / (teeth * 4)) * Math.PI * 2
      const r = i % 4 < 2 ? 1.05 : 0.8
      const p = [Math.cos(a) * r, Math.sin(a) * r]
      if (i) s.lineTo(...p)
      else s.moveTo(...p)
    }
    s.closePath()
    const hole = new Path()
    hole.absarc(0, 0, 0.4, 0, Math.PI * 2, true)
    s.holes.push(hole)
    const m = add(g, extrude(s, 0.3, 0.05))
    return { object: g, update: (t) => { m.rotation.z = t * 0.5 } }
  },

  truck() {
    const g = new Group()
    add(g, frameGeo(1.35, 0.95, 0.1, 0.12, 0.6), -0.42, 0.18, 0)
    add(g, frameGeo(0.75, 0.68, 0.12, 0.12, 0.6), 0.72, 0.045, 0)
    const wheels = [-0.7, 0.6].flatMap((x) => [-0.32, 0.32].map((z) => add(g, new TorusGeometry(0.2, 0.09, 12, 28), x, -0.42, z)))
    return {
      object: g,
      update: (t, p) => {
        g.position.x = (1 - p) * -1.6
        g.position.y = Math.sin(t * 9) * 0.012
        wheels.forEach((w) => { w.rotation.z = -t * 3 })
      },
    }
  },

  bars() {
    const g = new Group()
    const bars = [0.5, 0.85, 1.25, 1.75].map((h, i) => add(g, new BoxGeometry(0.34, h, 0.34).translate(0, h / 2, 0), -0.75 + i * 0.5, -0.85, 0))
    return {
      object: g,
      update: (t, p) => bars.forEach((b, i) => {
        b.scale.y = Math.max(0.01, Math.min(1, p * 2 - i * 0.25)) * (1 + Math.sin(t * 1.5 - i * 0.7) * 0.07)
      }),
    }
  },

  cart() {
    const g = new Group()
    tube(g, [V(-1.1, 0.8), V(-0.8, 0.8), V(-0.45, -0.35), V(0.75, -0.35)], { r: 0.075 })
    for (const z of [-0.28, 0.28]) {
      tube(g, [V(-0.72, 0.5, z), V(1.05, 0.5, z), V(0.78, -0.1, z), V(-0.52, -0.1, z)], { r: 0.065, closed: true })
      for (const x of [-0.3, 0.6]) add(g, new TorusGeometry(0.11, 0.06, 10, 24), x, -0.72, z)
    }
    for (const [x, y] of [[-0.72, 0.5], [1.05, 0.5], [0.78, -0.1], [-0.52, -0.1]]) tube(g, [V(x, y, -0.28), V(x, y, 0.28)], { r: 0.055 })
    return { object: g, update: (t, p) => { g.position.x = (1 - p) * -1.6 } }
  },

  globe() {
    const g = new Group()
    const r = 0.055
    for (let i = 0; i < 3; i++) add(g, new TorusGeometry(0.95, r, 10, 56)).rotation.y = (i / 3) * Math.PI
    for (const y of [-0.5, 0, 0.5]) add(g, new TorusGeometry(Math.sqrt(0.95 ** 2 - y ** 2), r, 10, 56), 0, y).rotation.x = Math.PI / 2
    const o = new Group()
    o.add(g)
    o.rotation.set(0.25, 0, -0.3)
    return { object: o, update: (t) => { g.rotation.y = t * 0.4 } }
  },

  // Drawn in the laptop photo's own pixel space (350 x 107), over the charts on its screen.
  charts() {
    const g = new Group()
    g.position.set(147, -56, 60)
    const at = (x, y) => [x - 147, -(y - 56)]
    const bars = [[90, 97, 50], [100, 107, 44.5], [109, 116, 39], [118, 125, 36], [127, 135.5, 29.5]].map(([x0, x1, top]) => {
      const h = 60.5 - top
      const geo = new BoxGeometry(x1 - x0, h, 9).translate(0, h / 2, 4.5)
      const [x, y] = at((x0 + x1) / 2, 60.5)
      return add(g, geo, x, y)
    })
    const [dx, dy] = at(171.5, 37.5)
    const ring = new Group()
    ring.position.set(dx, dy, 5)
    g.add(ring)
    for (const [from, len] of [[0.08, 2.7], [2.94, 1.5], [4.6, 1.6]]) {
      const s = new Shape()
      s.absarc(0, 0, 15.5, from, from + len, false)
      s.absarc(0, 0, 9, from + len, from, true)
      add(ring, extrude(s, 6, 0.4))
    }
    const area = add(
      g,
      extrude(polygon([[160, 87], [160, 85], [172, 77], [179, 80.5], [195, 63.5], [200.5, 87]].map(([x, y]) => at(x, y))), 7, 0.3),
      0, 0, 4,
    )
    return {
      object: g,
      update: (t, p) => {
        g.rotation.set(0.1 + Math.sin(t * 0.8) * 0.05, -0.32 + Math.sin(t * 0.6) * 0.14, 0)
        bars.forEach((b, i) => {
          const q = Math.max(0.01, Math.min(1, p * 2 - i * 0.2))
          b.scale.set(1, q * (1 + Math.sin(t * 1.3 + i * 0.8) * 0.05), 1)
        })
        ring.rotation.z = t * 0.35 + (1 - p) * 5
        ring.scale.setScalar(Math.max(0.01, p))
        area.scale.z = Math.max(0.01, p)
      },
    }
  },
}

