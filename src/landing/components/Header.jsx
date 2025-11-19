import React, { useState, useEffect } from 'react'
import tutiloLogo from '../../assets/tutilo-logo.png'
import './Header.css'

const Header = () => {
  const [activeLink, setActiveLink] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const EARLY_ACCESS_MAILTO = 'mailto:Tutilo25@gmail.com'
  
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: 'home', element: document.querySelector('.hero-section') },
        { id: 'how', element: document.getElementById('how-it-works') },
        { id: 'pricing', element: document.getElementById('pricing') }
      ]

      const scrollPosition = window.scrollY + 100

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section.element) {
          const offsetTop = section.element.offsetTop
          if (scrollPosition >= offsetTop) {
            setActiveLink(section.id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const handleContactClick = () => {
    closeMenu()
    window.location.href = EARLY_ACCESS_MAILTO
  }

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setActiveLink('home')
    closeMenu()
  }

  return (
    <header className="header">
      <div className="header-container">
        {/* LEFT: Logo Section */}
        <div className="logo-section" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          <img src={tutiloLogo} alt="Tutilo Logo" className="logo" />
          <span className="logo-text">TUTILO</span>
        </div>

        {/* RIGHT: Nav + Divider + Button */}
        <div className="right-section">
          <button
            className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            <span />
            <span />
            <span />
          </button>

          {/* EVERYTHING inside this nav will collapse on mobile */}
          <nav className={`navigation ${isMenuOpen ? 'open' : ''}`}>
            <a
              href="#home"
              className={`nav-link ${activeLink === 'home' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
                closeMenu()
              }}
            >
              HOME
            </a>
            <a
              href="#how-it-works"
              className={`nav-link ${activeLink === 'how' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
                closeMenu()
              }}
            >
              HOW IT WORKS
            </a>
            <a
              href="#pricing"
              className={`nav-link ${activeLink === 'pricing' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
                closeMenu()
              }}
            >
              PLANS AND PRICING
            </a>

            {/* Divider and Button moved INSIDE nav */}
            <div className="nav-divider" />

            <button className="login-btn" onClick={handleContactClick}>
              CONTACT US
            </button>
          </nav>
        </div>
      </div>
      
      {/* Optional: Click overlay to close menu on mobile */}
      {isMenuOpen && <div className="mobile-overlay" onClick={closeMenu}></div>}
    </header>
  )
}

export default Header