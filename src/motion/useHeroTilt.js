import { useEffect } from 'react'
import gsap from 'gsap'

/** Tilts the hero's 3D stage toward the pointer. */
export default function useHeroTilt(ref) {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const stage = ref.current
    const inner = stage.querySelector('.stage-3d')
    const area = stage.closest('.hero')
    const rx = gsap.quickTo(inner, 'rotationX', { duration: 0.9, ease: 'power3' })
    const ry = gsap.quickTo(inner, 'rotationY', { duration: 0.9, ease: 'power3' })
    const move = (e) => {
      const r = stage.getBoundingClientRect()
      ry(gsap.utils.clamp(-1, 1, (e.clientX - r.left - r.width / 2) / r.width) * 13)
      rx(gsap.utils.clamp(-1, 1, (e.clientY - r.top - r.height / 2) / r.height) * -10)
    }
    const leave = () => { rx(0); ry(0) }
    area.addEventListener('pointermove', move)
    area.addEventListener('pointerleave', leave)
    return () => {
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', leave)
    }
  }, [ref])
}
