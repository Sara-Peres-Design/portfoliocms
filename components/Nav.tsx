'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => { setIsOpen(false) }, [pathname])

  const isHome = pathname === '/'
  const close = () => setIsOpen(false)

  return (
    <nav>
      <Link href="/" className="nav-logo">Sara <span>Peres</span></Link>
      <button
        className={`nav-hamburger${isOpen ? ' open' : ''}`}
        aria-label="Menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span></span><span></span><span></span>
      </button>
      <ul className={`nav-links${isOpen ? ' open' : ''}`}>
        <li><Link href={isHome ? '#sobre' : '/#sobre'} onClick={close}>Sobre</Link></li>
        <li><Link href={isHome ? '#projetos' : '/#projetos'} onClick={close}>Projetos</Link></li>
        <li>
          <Link href="/logofolia" className={pathname === '/logofolia' ? 'active' : ''} onClick={close}>
            Logofólio
          </Link>
        </li>
        <li>
          <Link href="/identidade-visual" className={pathname === '/identidade-visual' ? 'active' : ''} onClick={close}>
            Identidade Visual
          </Link>
        </li>
        <li>
          <Link href="/social-media" className={pathname === '/social-media' ? 'active' : ''} onClick={close}>
            Social Media
          </Link>
        </li>
        <li><Link href={isHome ? '#contato' : '/#contato'} onClick={close}>Contato</Link></li>
      </ul>
    </nav>
  )
}
