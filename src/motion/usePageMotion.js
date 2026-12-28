import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.clearScrollMemory('manual') // the router restores positions itself

const AFTER_BLADES = 0.5

/**
 * Motion for one page. Everything travels along, or hinges on, the 16 degree slant from the hero.
 * With reduced motion on, none of this runs and the page is simply shown.
 */
export default function usePageMotion(root) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const each = (sel, fn) => gsap.utils.toArray(sel, root.current).forEach(fn)
      // The new page is measured before the scroll position resets, so allow for it.
      const onScreen = (el) => el.getBoundingClientRect().top + window.scrollY < window.innerHeight

      // Plays when the element scrolls in, or just after the blades if it is already on screen.
      const enter = (targets, trigger, from) => gsap.from(targets, {
        ease: 'expo.out', ...from,
        ...(onScreen(trigger) ? { delay: AFTER_BLADES + 0.35 } : { scrollTrigger: { trigger, start: 'clamp(top 92%)' } }),
      })
      // Follows the scroll, or plays once if it is already on screen.
      const follow = (target, trigger, end, from) => gsap.from(target, {
        ...from,
        ...(onScreen(trigger)
          ? { duration: 1.2, delay: AFTER_BLADES + 0.5 }
          : { scrollTrigger: { trigger, start: 'clamp(top 99%)', end: `clamp(top ${end}%)`, scrub: 0.6 } }),
      })

      // Home hero: panels swing in from depth.
      each('.hero', (hero) => {
        const q = gsap.utils.selector(hero)
        gsap.timeline({ defaults: { ease: 'expo.out' }, delay: AFTER_BLADES })
          .from(q('h1 .line > span'), { yPercent: 115, rotation: 5, duration: 1.1, stagger: 0.1 }, 0)
          .from(q('.pill'), { clipPath: 'polygon(0% 0%, 0% 0%, -12% 100%, 0% 100%)', duration: 1 }, 0.25)
          .from(q('.lead, .hero-copy .btn-row'), { x: -50, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.4)
          .from(q('.panel'), { z: -1100, rotationY: 95, x: 260, opacity: 0, duration: 1.5, stagger: 0.13, clearProps: 'transform,opacity' }, 0)
          .from(q('.hero-back'), { scaleX: 0.86, opacity: 0, duration: 0.9 }, 0.8)
        gsap.to(q('.stage'), { yPercent: 9, scale: 0.94, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
      })

      // Inner page heroes: the photo and its stripe drive in along the slant.
      each('.page-hero', (hero) => {
        const q = gsap.utils.selector(hero)
        gsap.timeline({ defaults: { ease: 'expo.out' }, delay: AFTER_BLADES - 0.1 })
          .from(q('.ph-stripe'), { xPercent: 130, duration: 1.2 }, 0)
          .from(q('.ph-photo'), { xPercent: 105, duration: 1.3 }, 0.08)
          .from(q('.ph-photo img'), { scale: 1.5, duration: 1.8 }, 0.08)
          .from(q('h1 .line > span'), { yPercent: 115, rotation: 4, duration: 1.1, stagger: 0.09 }, 0.15)
          .from(q('.ph-copy > :not(h1)'), { x: -50, opacity: 0, duration: 0.9, stagger: 0.09 }, 0.4)
        gsap.to(q('.ph-photo img'), { yPercent: 10, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
      })

      // Columns open like doors, hinged on their divider lines.
      each('.doors', (list) => {
        enter(list.querySelectorAll('.door'), list, { rotationY: 88, opacity: 0, transformPerspective: 900, transformOrigin: '0% 50%', duration: 1.3, stagger: 0.13 })
        enter(list.children, list, { '--divider': 0, duration: 0.9, stagger: 0.13 })
      })

      // Photo strips drive in with the yellow edge leading.
      each('.slant', (el) => {
        follow(el.querySelector('.slant-photo'), el, 58, { xPercent: -105, ease: 'power2.out' })
        follow(el.querySelector('.slant-stripe'), el, 58, { left: '-30%', ease: 'power3.out' })
        gsap.fromTo(el.querySelector('.slant-zoom'), { scale: 1.22 }, {
          scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'clamp(top bottom)', end: 'clamp(bottom 35%)', scrub: true },
        })
      })
      each('.strip-copy h2, .strip-copy > p', (el) => enter(el, el, { x: 90, opacity: 0, duration: 1 }))

      // Chips flip up from flat.
      each('.chips', (list) => enter(list.children, list, {
        rotationX: -100, opacity: 0, transformPerspective: 700, transformOrigin: '50% 0%', duration: 1.1, ease: 'back.out(1.6)', stagger: 0.08,
      }))

      // Bands tilt up from the page like a card being raised.
      each('.band', (el) => follow(el, el.parentElement, 64, {
        rotationX: 48, scale: 0.86, y: 60, transformPerspective: 1100, transformOrigin: '50% 100%', ease: 'power2.out',
      }))

      // Headings rise from behind their own baseline.
      each('section', (section) => {
        const lines = [...section.querySelectorAll('h2 .line > span')]
        if (lines.length) enter(lines, section, { yPercent: 115, duration: 1, stagger: 0.08 })
      })

      // Staircase: blocks rise one after another.
      each('.steps', (list) => enter(list.children, list, { yPercent: 70, opacity: 0, duration: 1.1, ease: 'back.out(1.3)', stagger: 0.12 }))

      // Photo cards swing round their left edge; mosaic tiles turn over in a wave.
      each('.cards > li', (li) => enter(li, li, { rotationY: 55, x: 60, opacity: 0, transformPerspective: 1100, transformOrigin: '0% 50%', duration: 1.2 }))
      each('.mosaic', (list) => enter(list.children, list, {
        rotationY: 180, transformPerspective: 1400, duration: 1.4, ease: 'expo.inOut', stagger: { each: 0.09, from: 'start' },
      }))
      each('.offer', (el) => {
        enter(el.querySelector('.offer-head'), el, { xPercent: -60, opacity: 0, duration: 1.1 })
        enter(el.querySelector('.offer-body'), el, { rotationY: -50, opacity: 0, transformPerspective: 1100, transformOrigin: '100% 50%', duration: 1.2 })
      })
      each('.form-card', (el) => enter(el, el, { rotationY: -38, z: -200, opacity: 0, transformPerspective: 1200, transformOrigin: '100% 50%', duration: 1.4 }))
      each('.cta-photo img', (img) => gsap.fromTo(img, { scale: 1.35, xPercent: 7 }, {
        scale: 1.06, xPercent: 0, ease: 'none', scrollTrigger: { trigger: img.closest('.cta'), start: 'clamp(top bottom)', end: 'clamp(bottom 75%)', scrub: true },
      }))

      const refresh = () => ScrollTrigger.refresh()
      const later = setTimeout(refresh, 400) // once the scroll position has reset
      window.addEventListener('load', refresh)
      document.fonts?.ready.then(refresh)
      return () => {
        clearTimeout(later)
        window.removeEventListener('load', refresh)
      }
    })

    return () => mm.revert()
  }, [root])
}
