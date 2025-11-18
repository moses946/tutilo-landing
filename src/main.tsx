import React from 'react'
import ReactDOM from 'react-dom/client'

import LandingPage from './landing/LandingPage'

const container = document.getElementById('app')

if (!container) {
  throw new Error('Failed to find the root element to mount the landing page.')
}

ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <LandingPage />
  </React.StrictMode>
)

