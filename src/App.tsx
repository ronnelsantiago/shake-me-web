import { useState } from 'react'
import { useShake } from './useShake'
import './App.css'

function App() {
  const [shakeCount, setShakeCount] = useState(0)

  const { permissionState, requestPermission } = useShake({
    threshold: 15,
    timeout: 1000,
    onShake: () => {
      setShakeCount(prev => prev + 1)
      if (navigator.vibrate) navigator.vibrate(200)
    }
  })

  return (
    <>
      <section id="center">
        <h1>Shake Me</h1>
        
        {permissionState === 'not_supported' && (
          <p style={{ color: 'red' }}>Your device does not support motion detection.</p>
        )}

        {permissionState === 'denied' && (
          <p style={{ color: 'red' }}>Permission denied. Please refresh and allow access.</p>
        )}

        {permissionState !== 'granted' && permissionState !== 'not_supported' && permissionState !== 'denied' && (
          <div className="permission-overlay">
            <p>We need access to your device motion to play.</p>
            <button 
              className="counter"
              onClick={requestPermission} 
            >
              Enable Sensors & Start
            </button>
          </div>
        )}

        {permissionState === 'granted' && (
          <div className="game-area">
            <h2>Shakes Detected: {shakeCount}</h2>
            <p>Shake your phone!</p>
          </div>
        )}
      </section>
    </>
  )
}

export default App
