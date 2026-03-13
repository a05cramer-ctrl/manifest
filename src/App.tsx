import { useState, useMemo } from 'react'
import characterImg from './hf_20260313_060341_0bdb37b2-684e-4cf8-91aa-f820862e1e6b__1_-removebg-preview.png'
import './App.css'

const CA = '362FC2KvcbWffrnWDjQZFNjGK1dWTGCAy8ZpAdfGpump'

const MONEY_ITEMS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * 360
  const rad = (angle * Math.PI) / 180
  const distance = 380 + Math.random() * 250
  const x = Math.cos(rad) * distance
  const y = Math.sin(rad) * distance
  const delay = Math.random() * 4
  const duration = 3.5 + Math.random() * 2.5
  const size = 18 + Math.random() * 16
  const rotation = Math.random() * 360
  return { x, y, delay, duration, size, rotation, id: i }
})

function App() {
  const [copied, setCopied] = useState(false)
  const moneyItems = useMemo(() => MONEY_ITEMS, [])

  const handleCopy = () => {
    navigator.clipboard.writeText(CA)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="page">
      <div className="stars" />
      <div className="stars-2" />
      <div className="stars-3" />

      <span className="logo-mark">$MANIFEST</span>

      <div className="socials">
        <a className="social-link" href="https://x.com/MANIFEST_devs" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter">
          <svg viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
      </div>

      <div className="nebula" />

      {/* Green energy beams */}
      <div className="beams">
        <div className="beam beam-1" />
        <div className="beam beam-2" />
        <div className="beam beam-3" />
        <div className="beam beam-4" />
        <div className="beam beam-5" />
        <div className="beam beam-6" />
      </div>

      {/* Floating money being pulled in */}
      <div className="money-field">
        {moneyItems.map((m) => (
          <span
            key={m.id}
            className="money"
            style={{
              '--start-x': `${m.x}px`,
              '--start-y': `${m.y}px`,
              '--delay': `${m.delay}s`,
              '--duration': `${m.duration}s`,
              '--size': `${m.size}px`,
              '--rot': `${m.rotation}deg`,
            } as React.CSSProperties}
          >
            $
          </span>
        ))}
      </div>

      <div className="character-wrapper">
        <img className="character" src={characterImg} alt="Manifesting" draggable={false} />
        <h1 className="title">Manifest</h1>
        <p className="tagline">close your eyes &middot; believe &middot; manifest</p>
      </div>

      <div className="ca" onClick={handleCopy} role="button" tabIndex={0}>
        <span className="ca-label">CA</span>
        <span className="ca-address">{CA}</span>
        <span className="ca-copy">{copied ? '✓' : '⧉'}</span>
      </div>
    </div>
  )
}

export default App
