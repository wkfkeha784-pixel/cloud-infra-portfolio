import { useEffect, useLayoutEffect, useRef } from 'react'
import { matchPath, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import { projects } from './data/projects'

const homeTitle = '박희철 | Cloud Infrastructure Engineer'

function RouteTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    const match = matchPath('/projects/:slug', pathname)
    const project = projects.find((item) => item.slug === match?.params.slug)
    document.title = project ? `${project.name} | 박희철 포트폴리오` : homeTitle
  }, [pathname])

  return null
}

function RouteScrollBehavior() {
  const { pathname, hash } = useLocation()
  const initialPathname = useRef<string | null>(pathname)

  useLayoutEffect(() => {
    // A fresh document without a fragment keeps native scroll and Tab order.
    // Keep this guard through StrictMode's setup/cleanup/setup replay. Once
    // a route or fragment changes, normal destination focus applies again.
    if (!hash && initialPathname.current === pathname) return
    initialPathname.current = null

    const target = hash
      ? document.getElementById(decodeURIComponent(hash.slice(1)))
      : document.querySelector<HTMLElement>('main h1')
    if (!target) return

    // Capture focus at route commit, before the next user interaction.
    const focusedAtSchedule = document.activeElement
    const frame = requestAnimationFrame(() => {
      // A newer focus action takes precedence over delayed route restoration.
      if (document.activeElement !== focusedAtSchedule) return
      if (hash) target.scrollIntoView({ block: 'start', behavior: 'instant' })
      else window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

      // Keep keyboard reading at the destination without adding a tab stop.
      if (!target.hasAttribute('tabindex')) target.tabIndex = -1
      target.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  // React Router does not re-run the [pathname, hash] effect when a user
  // activates the exact same anchor. Handle that reactivation separately,
  // without creating a duplicate history entry.
  useEffect(() => {
    const handleSameHashClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null
      if (!link) return

      const destination = new URL(link.href, window.location.href)
      if (
        !destination.hash ||
        destination.origin !== window.location.origin ||
        destination.pathname !== window.location.pathname ||
        destination.search !== window.location.search ||
        destination.hash !== window.location.hash
      ) return

      const target = document.getElementById(decodeURIComponent(destination.hash.slice(1)))
      if (!target) return

      // Stop Link from pushing the same URL again; restore reading position
      // for both pointer clicks and keyboard Enter.
      event.preventDefault()
      event.stopPropagation()
      requestAnimationFrame(() => {
        target.scrollIntoView({ block: 'start', behavior: 'instant' })
        if (!target.hasAttribute('tabindex')) target.tabIndex = -1
        target.focus({ preventScroll: true })
      })
    }

    document.addEventListener('click', handleSameHashClick, true)
    return () => document.removeEventListener('click', handleSameHashClick, true)
  }, [])

  return null
}

export default function App() {
  return (
    <>
      <RouteTitle />
      <RouteScrollBehavior />
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
