import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    // Only run on desktop
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches) return

    const dotEl = dot.current
    const ringEl = ring.current
    if (!dotEl || !ringEl) {
      console.warn('[CustomCursor] refs not mounted — cursor disabled')
      return
    }

    document.body.classList.add('custom-cursor-active')

    // Force visibility in case CSS didn't load
    Object.assign(dotEl.style, {
      position: 'fixed', left: '0', top: '0',
      width: '6px', height: '6px',
      borderRadius: '9999px', background: '#8f72ff',
      pointerEvents: 'none', zIndex: '9999',
      transform: 'translate(-50%, -50%)',
      boxShadow: '0 0 10px rgba(143,114,255,0.9)'
    })
    Object.assign(ringEl.style, {
      position: 'fixed', left: '0', top: '0',
      width: '34px', height: '34px',
      borderRadius: '9999px',
      border: '1.5px solid rgba(143,114,255,0.6)',
      background: 'transparent',
      pointerEvents: 'none', zIndex: '9998',
      transform: 'translate(-50%, -50%)',
      transition: 'width .2s ease, height .2s ease, background .2s ease'
    })

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx, ry = my
    let raf

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      dotEl.style.left = mx + 'px'
      dotEl.style.top = my + 'px'
    }

    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      ringEl.style.left = rx + 'px'
      ringEl.style.top = ry + 'px'
      raf = requestAnimationFrame(loop)
    }

    const grow = () => {
      ringEl.style.width = '54px'
      ringEl.style.height = '54px'
      ringEl.style.background = 'rgba(143,114,255,0.15)'
    }
    const shrink = () => {
      ringEl.style.width = '34px'
      ringEl.style.height = '34px'
      ringEl.style.background = 'transparent'
    }

    // Attach hover listeners with delegation — survives re-renders
    const onOver = (e) => {
      if (e.target.closest('a, button, [data-hover]')) grow()
    }
    const onOut = (e) => {
      if (e.target.closest('a, button, [data-hover]')) shrink()
    }

    // Initial position so it appears immediately
    dotEl.style.left = mx + 'px'
    dotEl.style.top = my + 'px'
    ringEl.style.left = rx + 'px'
    ringEl.style.top = ry + 'px'

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, true)
    document.addEventListener('mouseout', onOut, true)
    loop()

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver, true)
      document.removeEventListener('mouseout', onOut, true)
      document.body.classList.remove('custom-cursor-active')
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dot} aria-hidden="true" />
      <div ref={ring} aria-hidden="true" />
    </>
  )
}
