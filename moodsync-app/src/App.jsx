import { useState, useEffect } from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import './App.css'

function App() {
  const [isLoaded, setIsLoaded] = useState(false)
  
  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="mobile-welcome-container">
      {/* Forest Background */}
      <div className="forest-background"></div>
      <div className="forest-overlay"></div>
      
      {/* Falling Leaves Animation */}
      <div className="falling-leaves">
        <div className="leaf leaf-1">🍃</div>
        <div className="leaf leaf-2">🍂</div>
        <div className="leaf leaf-3">🍃</div>
        <div className="leaf leaf-4">🍂</div>
        <div className="leaf leaf-5">🍃</div>
        <div className="leaf leaf-6">🍂</div>
        <div className="leaf leaf-7">🍃</div>
        <div className="leaf leaf-8">🍂</div>
        <div className="leaf leaf-9">🍃</div>
        <div className="leaf leaf-10">🍂</div>
      </div>
      
      {/* Main Content */}
      <div className="mobile-hero">
        {/* Top Section */}
        <div className="top-section">
          <h1 className="app-title">
            <span className="mood-text">Mood</span>
            <span className="sync-text">Sync</span>
          </h1>
          
          <p className="slogan">
            Why <span className="highlight-mood">mood swing</span> when you have <span className="brand-name">MoodSync</span>!
          </p>
        </div>
        
        {/* Panda Animation Section */}
        <div className="animation-container">
          <div className="panda-stage">
            <DotLottieReact
              src="/panda-waving.lottie"
              loop
              autoplay
              style={{ width: '280px', height: '200px' }}
            />
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="bottom-section">
          <button className="sync-button">
            <span className="button-text">Let's Sync</span>
            <div className="button-glow-effect"></div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
