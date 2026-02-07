'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section')
      const scrollPos = window.scrollY + 100

      sections.forEach(section => {
        const sectionTop = section.offsetTop
        const sectionHeight = section.offsetHeight
        const sectionId = section.getAttribute('id')

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight && sectionId) {
          setActiveSection(sectionId)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img 
            src="/images/metal-secure-logo.png" 
            alt="Metal Secure" 
            className="logo-image"
          />
        </div>

        <nav className={`nav ${isMenuOpen ? 'nav-active' : ''}`}>
          <ul>
            <li>
              <Link 
                href="#home" 
                className={activeSection === 'home' ? 'active' : ''}
                onClick={closeMenu}
              >
                Главная
              </Link>
            </li>
            <li>
              <Link 
                href="#about" 
                className={activeSection === 'about' ? 'active' : ''}
                onClick={closeMenu}
              >
                О компании
              </Link>
            </li>
            <li>
              <Link 
                href="#services" 
                className={activeSection === 'services' ? 'active' : ''}
                onClick={closeMenu}
              >
                Услуги
              </Link>
            </li>
            <li>
              <Link 
                href="#process" 
                className={activeSection === 'process' ? 'active' : ''}
                onClick={closeMenu}
              >
                Процесс
              </Link>
            </li>
            <li>
              <Link 
                href="#contact" 
                className={activeSection === 'contact' ? 'active' : ''}
                onClick={closeMenu}
              >
                Контакты
              </Link>
            </li>
          </ul>
        </nav>

        <div className="header-buttons">
          <Link href="#contact" className="btn btn-primary">
            Связаться
          </Link>
        </div>

        <button className="hamburger" onClick={toggleMenu} aria-label="Меню">
          <span className="hamburger-icon">☰</span>
        </button>
      </div>
    </header>
  )
}