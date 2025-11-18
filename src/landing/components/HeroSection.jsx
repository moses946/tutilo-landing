import React from 'react'
import './HeroSection.css'

const HeroSection = () => {
  const handleContactClick = () => {
    window.location.href = 'mailto:Tutilo25@gmail.com?subject=Early%20Access%20Request'
  }

  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="hero-pattern"></div>
        <div className="hero-shapes">
          <div className="shape lightbulb">💡</div>
          <div className="shape triangle">▲</div>
          <div className="shape circle">●</div>
        </div>
      </div>
      
      <div className="hero-content">
        <h1 className="hero-title">
          An AI-powered co-pilot that adapts to your goals, pace, and style of learning.
        </h1>
        <button 
          className="hero-cta"
          onClick={handleContactClick}
        >
          TRY IT FOR FREE
        </button>
      </div>
      
      <div className="hero-book">
        <div className="book-icon">📖</div>
      </div>
    </section>
  )
}

export default HeroSection
