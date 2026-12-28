import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../content.js'
import { Link, useNav } from '../router.jsx'
import ThemeSwitch from './ThemeSwitch.jsx'
import { Button, Logo } from './ui.jsx'

export default function Header() {
  const { route } = useNav()
  const [open, setOpen] = useState(false)
  const section = route.split('/')[0]
  const close = () => setOpen(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className={`header ${open ? 'is-open' : ''}`}>
      <div className="wrap header-in">
        <Link to="home" className="logo-link" onClick={close}><Logo /></Link>
        <nav id="site-nav" className="nav" aria-label="Main">
          {NAV.map(({ label, to }) => (
            <Link key={to} to={to} aria-current={section === to ? 'page' : undefined} onClick={close}>{label}</Link>
          ))}
          <Link to="partner" className="nav-partner" aria-current={section === 'partner' ? 'page' : undefined} onClick={close}>Partner With Us</Link>
        </nav>
        <ThemeSwitch />
        <Button to="partner" onClick={close}>Partner With Us</Button>
        <button
          type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
