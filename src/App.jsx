import { useCallback, useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { ARTICLES } from './articles.js'
import { Router, useNav } from './router.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Insights from './pages/Insights.jsx'
import Article from './pages/Article.jsx'
import Contact from './pages/Contact.jsx'
import Partner from './pages/Partner.jsx'
import Industries from './pages/Industries.jsx'
import Privacy from './pages/Privacy.jsx'
import NotFound from './pages/NotFound.jsx'
import usePageMotion from './motion/usePageMotion.js'
import { cover, uncover } from './motion/blades.js'

const PAGES = {
  home: { title: 'Maha AI Talent', el: <Home /> },
  about: { title: 'About', el: <About /> },
  services: { title: 'Services', el: <Services /> },
  insights: { title: 'Insights', el: <Insights /> },
  contact: { title: 'Contact Us', el: <Contact /> },
  partner: { title: 'Partner With Us', el: <Partner /> },
  industries: { title: 'Industries', el: <Industries /> },
  privacy: { title: 'Privacy', el: <Privacy /> },
  'partner/employers': { title: 'For Indian Employers', el: <Partner employers /> },
}

function find(route) {
  if (PAGES[route]) return PAGES[route]
  const article = ARTICLES.find((a) => `insights/${a.slug}` === route)
  return article ? { title: article.title, el: <Article article={article} /> } : { title: 'Page not found', el: <NotFound /> }
}

function Page({ children }) {
  const ref = useRef(null)
  usePageMotion(ref)
  return <main id="main" tabIndex="-1" ref={ref}>{children}</main>
}

function Site() {
  const { route } = useNav()
  const { title, el } = find(route)
  useEffect(() => {
    document.title = route === 'home' ? title : `${title} | Maha AI Talent`
  }, [route, title])
  return (
    <>
      <Header />
      <Page key={route}>{el}</Page>
      <Footer />
    </>
  )
}

export default function App() {
  const blades = useRef(null)

  useEffect(() => {
    return uncover(blades.current)
  }, [])

  const transition = useCallback((swap) => {
    cover(blades.current, () => {
      let scroll
      flushSync(() => { scroll = swap() })
      scroll()
      document.getElementById('main')?.focus({ preventScroll: true })
    })
  }, [])

  return (
    <Router transition={transition}>
      <div className="blades" ref={blades} aria-hidden="true"><i /><i /><i /></div>
      <Site />
    </Router>
  )
}
