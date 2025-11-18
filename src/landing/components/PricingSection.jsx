import React from 'react'
import './PricingSection.css'
import howItWorksBg from "../../assets/How it works background image.png"

const PricingSection = () => {
  const handleContactClick = () => {
    window.location.href = 'mailto:Tutilo25@gmail.com?subject=Early%20Access%20Request'
  }

  const plans = [
    {
      name: 'Free',
      price: 'Ksh.0',
      period: 'Per month',
      description: 'Perfect for getting started with AI-powered learning',
      buttonText: 'Try for Free',
      buttonStyle: 'outline',
      features: [
        'Cheaper AI Model',
        'Upload up to 5 files (max 10 MB each)',
        'Create up to 5 notebooks to organize your studies',
        'Text-only summaries of your study materials',
        'Static concept maps to visualize topics',
        'Flashcards for active recall',
        'Quizzes to test and reinforce your knowledge'
      ],
      onButtonClick: handleContactClick
    },
    {
      name: 'Plus',
      price: 'Ksh.500',
      period: 'Per month',
      description: 'Ideal for students and professionals',
      buttonText: 'Pay for plus',
      buttonStyle: 'filled',
      features: [
        'URL Source Support',
        'Smart Concept Maps',
        'Higher upload limits: up to 12 files, 25 MB each',
        'Unlimited notebooks for all your subjects',
        'Video Explanations — Watch AI-generated visual breakdowns of complex ideas',
        'Multimodal Summaries — Learn through text, video, or audio',
        'Feynman Mode'
      ],
      onButtonClick: handleContactClick
    },
    {
      name: 'Pro',
      price: 'Ksh.1000',
      period: 'Per month',
      description: 'For power users and educators',
      buttonText: 'Coming soon',
      buttonStyle: 'disabled',
      features: [
        'Everything in Plus',
        'Custom learning paths',
        'Collaborative workspaces',
        'Advanced analytics',
        'API access',
        'Dedicated support'
      ],
      onButtonClick: handleContactClick
    }
  ]

  return (
    <section 
      className="pricing-section" 
      id="pricing"
      style={{
        backgroundImage: `url(${howItWorksBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="pricing-container">

        {/* Section Title */}
        <h2 className="pricing-title">Plans and Pricing</h2>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className="pricing-card">
              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="price">{plan.price}</span>
                  <span className="period">{plan.period}</span>
                </div>
                <p className="plan-description">{plan.description}</p>
              </div>

              <div className="plan-features">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="feature-item">
                    <span className="checkmark">✓</span>
                    <span className="feature-text">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={`plan-button ${plan.buttonStyle}`}
                onClick={plan.onButtonClick}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingSection
