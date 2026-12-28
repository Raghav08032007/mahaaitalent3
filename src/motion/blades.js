import gsap from 'gsap'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Three slanted blades close over the screen, the page changes behind them, and they sweep off. */
export function cover(el, swap) {
  if (calm()) return swap()
  const blades = [...el.children]
  gsap.killTweensOf(blades)
  gsap.set(el, { display: 'block' })
  // Lowest blade first, so the yellow one lands on top.
  gsap.fromTo([...blades].reverse(), { xPercent: -130 }, {
    xPercent: 0, duration: 0.55, stagger: 0.07, ease: 'expo.inOut',
    onComplete: () => { swap(); uncover(el) },
  })
}

export function uncover(el) {
  if (calm()) return
  const blades = [...el.children]
  gsap.set(el, { display: 'block' })
  const tween = gsap.fromTo(blades, { xPercent: 0 }, {
    xPercent: 130, duration: 0.95, stagger: 0.08, ease: 'expo.inOut',
    onComplete: () => gsap.set(el, { display: 'none' }),
  })
  return () => { tween.kill(); gsap.set(el, { display: 'none' }) }
}
