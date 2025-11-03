'use client'

import { useState, useRef, useEffect } from 'react'

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [curtainColor, setCurtainColor] = useState('#ffffff')
  const [patternOpacity, setPatternOpacity] = useState(100)
  const [showGrid, setShowGrid] = useState(true)
  const [curtainStyle, setCurtainStyle] = useState('standard')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    drawMockup()
  }, [uploadedImage, curtainColor, patternOpacity, showGrid, curtainStyle])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const drawMockup = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Clear canvas
    ctx.fillStyle = '#f0f0f0'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw bathroom background
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
    gradient.addColorStop(0, '#e8e8e8')
    gradient.addColorStop(1, '#d0d0d0')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw shower rod
    ctx.fillStyle = '#888888'
    ctx.fillRect(100, 50, 600, 15)

    // Draw rod ends
    ctx.beginPath()
    ctx.arc(100, 57, 12, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(700, 57, 12, 0, Math.PI * 2)
    ctx.fill()

    // Draw curtain shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'
    ctx.fillRect(125, 75, 550, 650)

    // Draw main curtain
    ctx.fillStyle = curtainColor
    ctx.fillRect(120, 70, 550, 650)

    // Draw uploaded image/pattern if exists
    if (uploadedImage) {
      const img = new Image()
      img.onload = () => {
        ctx.save()
        ctx.globalAlpha = patternOpacity / 100

        // Calculate scaling to fit curtain area
        const curtainWidth = 550
        const curtainHeight = 650
        const scale = Math.min(curtainWidth / img.width, curtainHeight / img.height)
        const scaledWidth = img.width * scale
        const scaledHeight = img.height * scale
        const x = 120 + (curtainWidth - scaledWidth) / 2
        const y = 70 + (curtainHeight - scaledHeight) / 2

        ctx.drawImage(img, x, y, scaledWidth, scaledHeight)
        ctx.restore()
      }
      img.src = uploadedImage
    }

    // Draw curtain rings
    ctx.fillStyle = '#c0c0c0'
    for (let i = 0; i < 10; i++) {
      const x = 140 + i * 52
      ctx.beginPath()
      ctx.arc(x, 65, 8, 0, Math.PI * 2)
      ctx.fill()
    }

    // Draw vertical folds/pleats
    if (curtainStyle === 'pleated') {
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)'
      ctx.lineWidth = 2
      for (let i = 0; i < 11; i++) {
        const x = 120 + i * 50
        ctx.beginPath()
        ctx.moveTo(x, 70)
        ctx.lineTo(x, 720)
        ctx.stroke()
      }
    }

    // Draw grid overlay
    if (showGrid) {
      ctx.strokeStyle = 'rgba(100, 100, 100, 0.2)'
      ctx.lineWidth = 1
      // Vertical lines
      for (let i = 0; i <= 5; i++) {
        const x = 120 + i * 110
        ctx.beginPath()
        ctx.moveTo(x, 70)
        ctx.lineTo(x, 720)
        ctx.stroke()
      }
      // Horizontal lines
      for (let i = 0; i <= 6; i++) {
        const y = 70 + i * 108
        ctx.beginPath()
        ctx.moveTo(120, y)
        ctx.lineTo(670, y)
        ctx.stroke()
      }
    }

    // Draw bathtub edge
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 720, 800, 80)
    ctx.fillStyle = '#e0e0e0'
    ctx.fillRect(0, 720, 800, 10)
  }

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement('a')
    link.download = 'shower-curtain-mockup.png'
    link.href = canvas.toDataURL()
    link.click()
  }

  const handleReset = () => {
    setUploadedImage(null)
    setCurtainColor('#ffffff')
    setPatternOpacity(100)
    setShowGrid(true)
    setCurtainStyle('standard')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: 'white',
          marginBottom: '40px',
          fontSize: '2.5rem',
          fontWeight: 'bold'
        }}>
          Shower Curtain Mockup Designer
        </h1>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 350px',
          gap: '30px',
          alignItems: 'start'
        }}>
          {/* Canvas Area */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
          }}>
            <canvas
              ref={canvasRef}
              width={800}
              height={800}
              style={{
                width: '100%',
                height: 'auto',
                border: '2px solid #e0e0e0',
                borderRadius: '8px'
              }}
            />
          </div>

          {/* Controls Panel */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
          }}>
            <h2 style={{
              marginTop: 0,
              marginBottom: '20px',
              fontSize: '1.5rem',
              color: '#333'
            }}>
              Design Controls
            </h2>

            {/* Upload Image */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#555'
              }}>
                Upload Design/Pattern
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '2px solid #ddd',
                  borderRadius: '6px',
                  fontSize: '14px'
                }}
              />
            </div>

            {/* Base Color */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#555'
              }}>
                Base Color
              </label>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <input
                  type="color"
                  value={curtainColor}
                  onChange={(e) => setCurtainColor(e.target.value)}
                  style={{
                    width: '60px',
                    height: '40px',
                    border: '2px solid #ddd',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                />
                <input
                  type="text"
                  value={curtainColor}
                  onChange={(e) => setCurtainColor(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '10px',
                    border: '2px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '14px'
                  }}
                />
              </div>
            </div>

            {/* Pattern Opacity */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#555'
              }}>
                Pattern Opacity: {patternOpacity}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={patternOpacity}
                onChange={(e) => setPatternOpacity(Number(e.target.value))}
                style={{
                  width: '100%',
                  height: '8px',
                  borderRadius: '4px',
                  outline: 'none'
                }}
              />
            </div>

            {/* Curtain Style */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#555'
              }}>
                Curtain Style
              </label>
              <select
                value={curtainStyle}
                onChange={(e) => setCurtainStyle(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '2px solid #ddd',
                  borderRadius: '6px',
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                <option value="standard">Standard</option>
                <option value="pleated">Pleated</option>
              </select>
            </div>

            {/* Show Grid */}
            <div style={{ marginBottom: '30px' }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                fontWeight: '600',
                color: '#555'
              }}>
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(e) => setShowGrid(e.target.checked)}
                  style={{
                    width: '20px',
                    height: '20px',
                    marginRight: '10px',
                    cursor: 'pointer'
                  }}
                />
                Show Grid
              </label>
            </div>

            {/* Action Buttons */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <button
                onClick={handleDownload}
                style={{
                  padding: '14px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Download Mockup
              </button>
              <button
                onClick={handleReset}
                style={{
                  padding: '14px',
                  background: 'white',
                  color: '#667eea',
                  border: '2px solid #667eea',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Reset All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
