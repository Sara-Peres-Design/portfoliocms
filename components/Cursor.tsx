'use client'

import { useEffect } from 'react'

export default function Cursor() {
  useEffect(() => {
    const cur = document.getElementById('cursor')
    const ring = document.getElementById('cursor-ring')
    if (!cur || !ring || !window.matchMedia('(pointer:fine)').matches) return

    let mx = 0, my = 0, rx = 0, ry = 0
    const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }
    window.addEventListener('mousemove', move)

    let rafId: number
    const loop = () => {
      rx += (mx - rx) * 0.12
      ry += (my - ry) * 0.12
      cur.style.left = mx - 5 + 'px'
      cur.style.top = my - 5 + 'px'
      ring.style.left = rx - 18 + 'px'
      ring.style.top = ry - 18 + 'px'
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div id="cursor"></div>
      <div id="cursor-ring"></div>
    </>
  )
}
