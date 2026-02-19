'use client'

import { useState, useEffect } from 'react'

const PASSWORD = 'Newfish2026'

export default function Home() {
  const [unlocked, setUnlocked] = useState(false)
  const [input, setInput] = useState('')
  const [error, setError] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('freedom-taller-newfish-unlocked')
      if (stored === 'true') setUnlocked(true)
    }
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (input === PASSWORD) {
      setUnlocked(true)
      sessionStorage.setItem('freedom-taller-newfish-unlocked', 'true')
    } else {
      setError(true)
      setTimeout(() => setError(false), 2000)
    }
  }

  if (!mounted) return null

  if (unlocked) {
    return (
      <iframe
        src="/dashboard.html"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          border: 'none',
        }}
      />
    )
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Inter', sans-serif;
          background: #F0EDEA;
          color: #2D2A26;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .gate {
          text-align: center;
          max-width: 400px;
          padding: 48px 32px;
        }
        .gate-logo {
          font-weight: 800;
          font-size: 20px;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }
        .gate-sub {
          font-size: 14px;
          color: #8B8680;
          margin-bottom: 40px;
          line-height: 1.5;
        }
        .gate-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #8B8680;
          margin-bottom: 12px;
          display: block;
        }
        .gate-input {
          width: 100%;
          padding: 14px 18px;
          border: 2px solid #E0DCD6;
          border-radius: 12px;
          font-family: inherit;
          font-size: 16px;
          text-align: center;
          letter-spacing: 2px;
          background: #FDFBF7;
          outline: none;
          transition: all 0.2s;
        }
        .gate-input:focus {
          border-color: #2D2A26;
        }
        .gate-input.error {
          border-color: #C0392B;
          animation: shake 0.4s ease;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .gate-btn {
          width: 100%;
          padding: 14px;
          margin-top: 16px;
          border: none;
          border-radius: 12px;
          background: #2D2A26;
          color: #FDFBF7;
          font-family: inherit;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s;
          letter-spacing: 0.5px;
        }
        .gate-btn:hover { background: #454038; }
        .gate-error {
          font-size: 12px;
          color: #C0392B;
          margin-top: 12px;
          height: 18px;
        }
        .gate-pieces {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-bottom: 32px;
        }
        .gate-piece {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          border: 1.5px solid;
        }
        .gp-blue { background: #DAE8F0; border-color: #B5CDD9; }
        .gp-green { background: #D8E8D4; border-color: #B0CDA8; }
        .gp-orange { background: #F2E0C8; border-color: #D9C4A4; }
        .gp-purple { background: #DFD5DF; border-color: #C4B4C4; }
        .gp-pink { background: #E0D0E0; border-color: #C8B0C8; }
      `}</style>

      <div className="gate">
        <div className="gate-pieces">
          <div className="gate-piece gp-blue">&#9993;</div>
          <div className="gate-piece gp-green">&#9881;</div>
          <div className="gate-piece gp-orange">&#9745;</div>
          <div className="gate-piece gp-purple">&#128100;</div>
          <div className="gate-piece gp-pink">&#128196;</div>
        </div>
        <div className="gate-logo">FREEDOM</div>
        <div className="gate-sub">
          Taller de Automatizaci&oacute;n — Newfish<br />
          Constructor interactivo de procesos
        </div>
        <form onSubmit={handleSubmit}>
          <label className="gate-label">Contrase&ntilde;a de acceso</label>
          <input
            className={`gate-input ${error ? 'error' : ''}`}
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
            autoFocus
          />
          <button className="gate-btn" type="submit">Acceder</button>
          <div className="gate-error">{error ? 'Contrase\u00f1a incorrecta' : ''}</div>
        </form>
      </div>
    </>
  )
}
