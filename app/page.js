"use client"

import { useState, useEffect } from 'react'

export default function Dashboard() {
  const [time, setTime] = useState('')
  const [score, setScore] = useState(85)

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString())
    }
    tick()
    const i = setInterval(tick, 1000)
    return () => clearInterval(i)
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0e1a',
      color: 'white',
      padding: '20px'
    }}>
      {/* Header */}
      <div style={{
        background: '#1e293b',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #10b981, #3b82f6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: '20px'
          }}>
            ⟐
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '24px' }}>OpenClaw Trading</h1>
            <p style={{ margin: 0, color: '#94a3b8' }}>Institutional Dashboard</p>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '28px', fontWeight: 'bold', fontFamily: 'monospace' }}>{time}</div>
          <div style={{ color: '#64748b' }}>Live Market Data</div>
        </div>
      </div>

      {/* Score Card */}
      <div style={{
        background: '#1e293b',
        borderRadius: '12px',
        padding: '30px',
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        <h2 style={{ margin: '0 0 20px 0' }}>Trade Score</h2>
        <div style={{ fontSize: '72px', fontWeight: 'bold', color: '#10b981' }}>
          {score}
        </div>
        <div style={{ fontSize: '24px', color: '#10b981', marginTop: '10px' }}>
          A+ (EXECUTE — Full Risk)
        </div>
      </div>

      {/* Instruments */}
      <div style={{
        background: '#1e293b',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px'
      }}>
        <h2 style={{ margin: '0 0 15px 0' }}>Instruments</h2>
        <div style={{ display: 'grid', gap: '10px' }}>
          {['EUR/USD', 'GBP/USD', 'XAU/USD', 'ES', 'CL'].map((inst, i) => (
            <div key={i} style={{
              background: '#0f172a',
              borderRadius: '8px',
              padding: '15px',
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <div style={{ fontWeight: 'bold' }}>{inst}</div>
              <div style={{ color: '#10b981' }}>+0.12%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Trade Journal */}
      <div style={{
        background: '#1e293b',
        borderRadius: '12px',
        padding: '20px'
      }}>
        <h2 style={{ margin: '0 0 15px 0' }}>Trade Journal</h2>
        <div style={{ display: 'grid', gap: '10px' }}>
          {[
            { inst: 'GBP/USD', time: '21:26', size: '10,000', pnl: '+$42.50' },
            { inst: 'EUR/USD', time: '21:02', size: '3,000', pnl: '-$8.20' },
            { inst: 'EUR/USD', time: '21:01', size: '3,000', pnl: '-$7.50' },
          ].map((trade, i) => (
            <div key={i} style={{
              background: '#0f172a',
              borderRadius: '8px',
              padding: '15px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr 1fr',
              gap: '10px'
            }}>
              <div style={{ fontWeight: 'bold' }}>{trade.inst}</div>
              <div style={{ fontFamily: 'monospace' }}>{trade.time}</div>
              <div style={{ fontFamily: 'monospace' }}>{trade.size}</div>
              <div style={{ 
                fontWeight: 'bold',
                color: trade.pnl.startsWith('+') ? '#10b981' : '#ef4444'
              }}>
                {trade.pnl}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        marginTop: '30px',
        textAlign: 'center',
        color: '#64748b',
        padding: '20px'
      }}>
        <div>OpenClaw Institutional Trading Dashboard • Ready for Deployment</div>
      </div>
    </div>
  )
}
