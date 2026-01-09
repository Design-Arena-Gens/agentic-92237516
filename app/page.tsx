'use client'

import { useState, useEffect } from 'react'

const colors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
  '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B739', '#52B788'
]

const shapes = ['circle', 'square', 'triangle', 'star', 'heart']

interface Particle {
  id: number
  x: number
  y: number
  size: number
  color: string
  shape: string
  vx: number
  vy: number
  rotation: number
  rotationSpeed: number
}

export default function Home() {
  const [particles, setParticles] = useState<Particle[]>([])
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isGenerating, setIsGenerating] = useState(false)
  const [quote, setQuote] = useState('')

  const quotes = [
    "Creativity is intelligence having fun",
    "The best way to predict the future is to create it",
    "Innovation distinguishes between a leader and a follower",
    "Imagination is more important than knowledge",
    "The only way to do great work is to love what you do",
    "Stay hungry, stay foolish",
    "Think different",
    "Be the change you wish to see",
    "Life is what happens when you're making other plans",
    "The journey of a thousand miles begins with one step"
  ]

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)])
  }, [])

  const createParticle = (x: number, y: number): Particle => ({
    id: Math.random(),
    x,
    y,
    size: Math.random() * 50 + 20,
    color: colors[Math.floor(Math.random() * colors.length)],
    shape: shapes[Math.floor(Math.random() * shapes.length)],
    vx: (Math.random() - 0.5) * 4,
    vy: (Math.random() - 0.5) * 4,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 5
  })

  useEffect(() => {
    if (particles.length === 0) return

    const interval = setInterval(() => {
      setParticles(prev =>
        prev
          .map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            rotation: p.rotation + p.rotationSpeed,
            vx: p.x < 0 || p.x > window.innerWidth ? -p.vx * 0.9 : p.vx,
            vy: p.y < 0 || p.y > window.innerHeight ? -p.vy * 0.9 : p.vy
          }))
          .filter(p =>
            p.x > -100 && p.x < window.innerWidth + 100 &&
            p.y > -100 && p.y < window.innerHeight + 100 &&
            Math.abs(p.vx) > 0.1 && Math.abs(p.vy) > 0.1
          )
      )
    }, 16)

    return () => clearInterval(interval)
  }, [particles.length])

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY })
  }

  const handleClick = (e: React.MouseEvent) => {
    const newParticles = Array.from({ length: 10 }, () =>
      createParticle(e.clientX, e.clientY)
    )
    setParticles(prev => [...prev, ...newParticles])
  }

  const generateArt = () => {
    setIsGenerating(true)
    setParticles([])

    const artParticles: Particle[] = []
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const x = Math.random() * window.innerWidth
        const y = Math.random() * window.innerHeight
        artParticles.push(createParticle(x, y))
        setParticles([...artParticles])
      }, i * 50)
    }

    setTimeout(() => {
      setIsGenerating(false)
      setQuote(quotes[Math.floor(Math.random() * quotes.length)])
    }, 2500)
  }

  const clearCanvas = () => {
    setParticles([])
  }

  const getShapePath = (shape: string, size: number) => {
    const half = size / 2
    switch (shape) {
      case 'circle':
        return `M 0,0 m -${half},0 a ${half},${half} 0 1,0 ${size},0 a ${half},${half} 0 1,0 -${size},0`
      case 'square':
        return `M -${half},-${half} L ${half},-${half} L ${half},${half} L -${half},${half} Z`
      case 'triangle':
        return `M 0,-${half} L ${half},${half} L -${half},${half} Z`
      case 'star':
        const points = 5
        let path = ''
        for (let i = 0; i < points * 2; i++) {
          const radius = i % 2 === 0 ? half : half / 2
          const angle = (Math.PI * i) / points - Math.PI / 2
          const x = Math.cos(angle) * radius
          const y = Math.sin(angle) * radius
          path += `${i === 0 ? 'M' : 'L'} ${x},${y} `
        }
        return path + 'Z'
      case 'heart':
        return `M 0,-${half/3}
                C -${half},-${half} -${half},${half/3} 0,${half}
                C ${half},${half/3} ${half},-${half} 0,-${half/3} Z`
      default:
        return ''
    }
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onClick={handleClick}
      style={{
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        overflow: 'hidden',
        position: 'relative',
        cursor: 'crosshair',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      <div style={{
        position: 'absolute',
        top: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center',
        color: 'white',
        zIndex: 1000,
        pointerEvents: 'none'
      }}>
        <h1 style={{
          fontSize: '3rem',
          margin: '0 0 1rem 0',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          ✨ Interactive Art Generator ✨
        </h1>
        <p style={{
          fontSize: '1.2rem',
          fontStyle: 'italic',
          textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
        }}>
          "{quote}"
        </p>
        <p style={{
          fontSize: '1rem',
          marginTop: '0.5rem',
          opacity: 0.9
        }}>
          Click anywhere to create art • Press Generate for magic
        </p>
      </div>

      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        display: 'flex',
        gap: '1rem',
        zIndex: 1000,
        pointerEvents: 'auto'
      }}>
        <button
          onClick={generateArt}
          disabled={isGenerating}
          style={{
            padding: '1rem 2rem',
            fontSize: '1.2rem',
            background: isGenerating
              ? 'rgba(255,255,255,0.3)'
              : 'rgba(255,255,255,0.9)',
            border: 'none',
            borderRadius: '50px',
            cursor: isGenerating ? 'not-allowed' : 'pointer',
            fontWeight: 'bold',
            color: '#667eea',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            transition: 'all 0.3s ease',
            transform: isGenerating ? 'scale(0.95)' : 'scale(1)'
          }}
          onMouseOver={(e) => {
            if (!isGenerating) e.currentTarget.style.transform = 'scale(1.05)'
          }}
          onMouseOut={(e) => {
            if (!isGenerating) e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          {isGenerating ? '✨ Generating...' : '🎨 Generate Art'}
        </button>

        <button
          onClick={clearCanvas}
          style={{
            padding: '1rem 2rem',
            fontSize: '1.2rem',
            background: 'rgba(255,255,255,0.9)',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: 'bold',
            color: '#764ba2',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          🗑️ Clear
        </button>
      </div>

      <div
        style={{
          position: 'fixed',
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.5)',
          border: '2px solid white',
          pointerEvents: 'none',
          zIndex: 10000,
          left: mousePos.x - 10,
          top: mousePos.y - 10,
          transition: 'all 0.1s ease'
        }}
      />

      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none'
        }}
      >
        {particles.map(particle => (
          <g
            key={particle.id}
            transform={`translate(${particle.x}, ${particle.y}) rotate(${particle.rotation})`}
          >
            <path
              d={getShapePath(particle.shape, particle.size)}
              fill={particle.color}
              opacity="0.8"
              style={{
                filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.3))'
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
