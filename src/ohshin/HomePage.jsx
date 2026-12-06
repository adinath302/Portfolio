import React from 'react'
import Hero from './Hero'
import AboutSection from './AboutSection'

const HomePage = ({ navigate }) => {
  return (
    <div className="snap-container">
      <Hero navigate={navigate} />
      <AboutSection />
    </div>
  )
}

export default HomePage
