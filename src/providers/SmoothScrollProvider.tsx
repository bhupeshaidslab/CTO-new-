import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import Lenis from '@studio-freight/lenis'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'

interface SmoothScrollContextValue {
  lenis: Lenis | null
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({ lenis: null })

export const SmoothScrollProvider = ({ children }: { children: ReactNode }) => {
  const lenisRef = useRef<Lenis | null>(null)
  const frameRef = useRef<number | null>(null)
  const { pathname } = useLocation()
  const prefersReducedMotion = useReducedMotion()
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null)

  useEffect(() => {
    const root = document.documentElement
    const { body } = document

    if (prefersReducedMotion) {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current)
        frameRef.current = null
      }

      lenisRef.current?.destroy()
      lenisRef.current = null
      setLenisInstance(null)
      root.classList.remove('lenis', 'lenis-smooth')
      body.classList.remove('lenis')
      return
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    setLenisInstance(lenis)

    root.classList.add('lenis', 'lenis-smooth')
    body.classList.add('lenis')

    const animate = (time: number) => {
      lenis.raf(time)
      frameRef.current = requestAnimationFrame(animate)
    }

    frameRef.current = requestAnimationFrame(animate)

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current)
        frameRef.current = null
      }

      lenis.destroy()
      lenisRef.current = null
      root.classList.remove('lenis', 'lenis-smooth')
      body.classList.remove('lenis')
    }
  }, [prefersReducedMotion])

  useEffect(() => {
    if (prefersReducedMotion) {
      window.scrollTo({ top: 0 })
      return
    }

    const lenis = lenisRef.current
    if (!lenis) {
      window.scrollTo({ top: 0 })
      return
    }

    lenis.stop()
    lenis.scrollTo(0, { immediate: true })
    requestAnimationFrame(() => {
      lenis.start()
    })
  }, [pathname, prefersReducedMotion])

  return (
    <SmoothScrollContext.Provider value={{ lenis: lenisInstance }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}

export const useSmoothScroll = () => useContext(SmoothScrollContext)
