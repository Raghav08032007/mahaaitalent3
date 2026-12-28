import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

// A small client-side router. Pages are 'home', 'about', 'insights/some-article' and so on.
const HASH = import.meta.env.MODE === 'preview'

export const href = (to) => {
  if (HASH) return `#${to.replace('/', '-')}`
  return to === 'home' ? '/' : `/${to}`
}
const read = () => {
  const raw = HASH ? window.location.hash.slice(1).replace('-', '/') : window.location.pathname
  return raw.replace(/^\/+|\/+$/g, '') || 'home'
}

const Nav = createContext({ route: 'home', go: () => {} })
export const useNav = () => useContext(Nav)

/** `transition(swap)` covers the screen, calls swap(), then uncovers it. */
export function Router({ transition, children }) {
  const [route, setRoute] = useState(read)
  const positions = useRef(new Map())
  const current = useRef(route)

  const show = useCallback((next, y = 0) => {
    current.current = next
    transition(() => {
      setRoute(next)
      return () => window.scrollTo({ top: y, behavior: 'instant' })
    })
  }, [transition])

  const go = useCallback((to) => {
    if (to === current.current) return window.scrollTo({ top: 0, behavior: 'smooth' })
    positions.current.set(current.current, window.scrollY)
    window.history.pushState(null, '', href(to))
    show(to)
  }, [show])

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const back = () => {
      const next = read()
      if (next !== current.current) show(next, positions.current.get(next) ?? 0)
    }
    window.addEventListener('popstate', back)
    window.addEventListener('hashchange', back)
    return () => {
      window.removeEventListener('popstate', back)
      window.removeEventListener('hashchange', back)
    }
  }, [show])

  return <Nav.Provider value={{ route, go }}>{children}</Nav.Provider>
}

export function Link({ to, children, onClick, ...props }) {
  const { go } = useNav()
  return (
    <a
      href={href(to)} {...props}
      onClick={(e) => {
        onClick?.(e)
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
        e.preventDefault()
        go(to)
      }}
    >
      {children}
    </a>
  )
}
