import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useSmoothScroll } from '../providers/SmoothScrollProvider'

const NAV_LINKS = [
  { path: '/', label: 'Overview', end: true },
  { path: '/services', label: 'Services' },
  { path: '/culture', label: 'Culture' },
  { path: '/contact', label: 'Contact' },
]

const FOCUSABLE_SELECTORS =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), [role="button"]'

const GlobalLayout = () => {
  const { lenis } = useSmoothScroll()
  const location = useLocation()
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const headerBackground = useTransform(scrollY, [0, 120], ['rgba(248, 250, 252, 0.86)', 'rgba(255, 255, 255, 0.95)'])
  const headerShadow = useTransform(scrollY, [0, 120], ['0px 0px 0px rgba(15, 23, 42, 0)', '0px 24px 48px rgba(15, 23, 42, 0.14)'])

  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const hasOpenedDrawerRef = useRef(false)

  const animationTimings = useMemo(
    () => ({
      overlay: shouldReduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
      drawer: shouldReduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
      page: shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    }),
    [shouldReduceMotion],
  )

  useEffect(() => {
    if (!mainRef.current) return

    const node = mainRef.current
    requestAnimationFrame(() => {
      node.focus({ preventScroll: true })
    })
  }, [location.pathname])

  useEffect(() => {
    if (!isDrawerOpen) {
      if (hasOpenedDrawerRef.current) {
        menuButtonRef.current?.focus()
      }

      document.body.style.removeProperty('overflow')
      lenis?.start()
      return
    }

    hasOpenedDrawerRef.current = true
    document.body.style.setProperty('overflow', 'hidden')
    lenis?.stop()

    const drawerNode = drawerRef.current
    if (!drawerNode) {
      return
    }

    const focusable = Array.from(drawerNode.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS))
    const firstFocusable = focusable[0]
    const lastFocusable = focusable[focusable.length - 1]

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setIsDrawerOpen(false)
        return
      }

      if (event.key !== 'Tab' || focusable.length === 0) {
        return
      }

      if (event.shiftKey) {
        if (document.activeElement === firstFocusable) {
          event.preventDefault()
          lastFocusable?.focus()
        }
        return
      }

      if (document.activeElement === lastFocusable) {
        event.preventDefault()
        firstFocusable?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    firstFocusable?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.removeProperty('overflow')
      lenis?.start()
    }
  }, [isDrawerOpen, lenis])

  useEffect(() => {
    setIsDrawerOpen(false)
  }, [location.pathname])

  const toggleDrawer = () => {
    setIsDrawerOpen((current) => !current)
  }

  const closeDrawer = () => {
    setIsDrawerOpen(false)
  }

  const handleSkipToContent = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    const main = mainRef.current
    if (!main) {
      return
    }

    if (!shouldReduceMotion && lenis) {
      lenis.scrollTo(main, { immediate: true })
    } else {
      main.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' })
    }

    requestAnimationFrame(() => {
      main.focus({ preventScroll: true })
    })
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content" onClick={handleSkipToContent}>
        Skip to main content
      </a>

      <motion.header
        className="site-header"
        style={{
          backgroundColor: shouldReduceMotion ? 'var(--shell-surface)' : headerBackground,
          boxShadow: shouldReduceMotion ? '0 12px 24px rgba(15, 23, 42, 0.08)' : headerShadow,
        }}
        initial={shouldReduceMotion ? false : { y: -80, opacity: 0 }}
        animate={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
        transition={animationTimings.drawer}
      >
        <div className="site-header__inner">
          <div className="branding" aria-label="Global">
            <span className="branding__mark" aria-hidden="true">
              ●
            </span>
            <span className="branding__text">Aurora Studio</span>
          </div>

          <nav aria-label="Primary" className="site-nav site-nav--desktop">
            <ul className="site-nav__list">
              {NAV_LINKS.map(({ path, label, end }) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    end={end}
                    className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__cta">
            <button
              type="button"
              className="menu-toggle"
              onClick={toggleDrawer}
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-navigation"
              aria-haspopup="true"
              aria-label="Toggle navigation"
              ref={menuButtonRef}
            >
              <span className="menu-toggle__label">Menu</span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isDrawerOpen ? (
          <motion.div
            className="nav-drawer__backdrop"
            initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: shouldReduceMotion ? 1 : 0 }}
            transition={animationTimings.overlay}
            onClick={closeDrawer}
          >
            <motion.nav
              id="mobile-navigation"
              aria-label="Primary"
              aria-modal="true"
              role="dialog"
              ref={drawerRef}
              className="nav-drawer"
              data-lenis-prevent
              initial={{ x: shouldReduceMotion ? 0 : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: shouldReduceMotion ? 0 : '100%' }}
              transition={animationTimings.drawer}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="nav-drawer__header">
                <span className="nav-drawer__title">Navigation</span>
                <button type="button" className="nav-drawer__close" onClick={closeDrawer}>
                  Close
                </button>
              </div>
              <ul className="nav-drawer__list">
                {NAV_LINKS.map(({ path, label, end }) => (
                  <li key={path}>
                    <NavLink
                      to={path}
                      end={end}
                      className={({ isActive }) => `nav-drawer__link${isActive ? ' is-active' : ''}`}
                      onClick={closeDrawer}
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className="main-content"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -32 }}
          transition={animationTimings.page}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div>
            <span className="branding__text">Aurora Studio</span>
            <p className="site-footer__summary">
              Helping teams craft immersive, inclusive digital experiences that move gracefully.
            </p>
          </div>
          <div className="site-footer__meta">
            <p>© {new Date().getFullYear()} Aurora Studio. All rights reserved.</p>
            <nav aria-label="Footer">
              <ul className="site-footer__nav">
                <li>
                  <a href="mailto:hello@aurorastudio.com">hello@aurorastudio.com</a>
                </li>
                <li>
                  <a href="tel:+11234567890">+1 (123) 456-7890</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default GlobalLayout
