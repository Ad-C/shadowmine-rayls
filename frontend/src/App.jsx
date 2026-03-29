import React, { useState, useEffect, useRef } from 'react'

/* ─── constants ──────────────────────────────────────────────────────── */

const mono = { fontFamily: "'JetBrains Mono', 'Courier New', monospace" }

function truncate(hash, head = 10, tail = 8) {
  if (!hash) return ''
  return `${hash.slice(0, head)}…${hash.slice(-tail)}`
}

const STEPS = [
  { id: 1, label: 'Supply tokenized',   panel: 'supplier' },
  { id: 2, label: 'Demand intent sent', panel: 'buyer'    },
  { id: 3, label: 'AI attestation',     panel: 'public'   },
]

/* ─── Toast ──────────────────────────────────────────────────────────── */

function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2400)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div style={{
      position: 'fixed', bottom: 32, right: 32, zIndex: 999,
      padding: '12px 20px',
      background: '#0d1a2a',
      border: '1px solid rgba(0,212,200,0.35)',
      borderRadius: 8,
      color: 'var(--cyan)',
      fontSize: 13,
      fontWeight: 500,
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
      animation: 'fadeSlideIn 0.2s ease',
    }}>
      <span style={{ marginRight: 8, color: 'var(--green)' }}>✓</span>
      {message}
      <style>{`@keyframes fadeSlideIn { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:translateY(0) } }`}</style>
    </div>
  )
}

/* ─── Demo stepper ───────────────────────────────────────────────────── */

function DemoStepper({ currentStep, onStep }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 0,
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(100,160,220,0.1)',
      borderRadius: 8,
      padding: '6px 8px',
    }}>
      <span style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginRight: 12, whiteSpace: 'nowrap' }}>
        Demo flow
      </span>
      {STEPS.map((step, i) => {
        const done = currentStep > step.id
        const active = currentStep === step.id
        return (
          <React.Fragment key={step.id}>
            {i > 0 && (
              <div style={{
                width: 24, height: 1,
                background: done ? 'var(--cyan)' : 'rgba(100,160,220,0.15)',
                transition: 'background 0.4s',
              }} />
            )}
            <button
              onClick={() => onStep(step.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '5px 12px',
                borderRadius: 6,
                border: `1px solid ${active ? 'rgba(0,212,200,0.4)' : done ? 'rgba(62,207,142,0.25)' : 'rgba(100,160,220,0.1)'}`,
                background: active ? 'rgba(0,212,200,0.08)' : done ? 'rgba(62,207,142,0.06)' : 'transparent',
                color: active ? 'var(--cyan)' : done ? 'var(--green)' : 'var(--text-muted)',
                fontSize: 11, fontWeight: 600, cursor: 'pointer',
                transition: 'all 0.2s',
                fontFamily: 'Inter, system-ui, sans-serif',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{
                width: 16, height: 16, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 9, fontWeight: 700,
                background: active ? 'var(--cyan)' : done ? 'var(--green)' : 'rgba(100,160,220,0.15)',
                color: active || done ? '#000' : 'var(--text-muted)',
                flexShrink: 0,
              }}>
                {done ? '✓' : step.id}
              </span>
              {step.label}
            </button>
          </React.Fragment>
        )
      })}
      <div style={{ width: 16 }} />
      <button
        onClick={() => onStep(0)}
        style={{
          padding: '5px 10px', borderRadius: 6,
          border: '1px solid rgba(100,160,220,0.1)',
          background: 'transparent',
          color: 'var(--text-muted)',
          fontSize: 10, cursor: 'pointer',
          fontFamily: 'Inter, system-ui, sans-serif',
          letterSpacing: '0.06em',
        }}
      >
        Reset
      </button>
    </div>
  )
}

/* ─── Badge ──────────────────────────────────────────────────────────── */

function Badge({ variant }) {
  const isPublic = variant === 'public'
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      fontSize: 10, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase',
      padding: '3px 10px', borderRadius: 4,
      border: `1px solid ${isPublic ? 'var(--badge-public-border)' : 'var(--badge-private-border)'}`,
      background: isPublic ? 'var(--badge-public-bg)' : 'var(--badge-private-bg)',
      color: isPublic ? 'var(--badge-public-color)' : 'var(--badge-private-color)',
    }}>
      <span style={{
        width: 5, height: 5, borderRadius: '50%',
        background: isPublic ? 'var(--cyan)' : 'var(--badge-private-color)',
        boxShadow: isPublic ? '0 0 6px var(--cyan)' : '0 0 6px var(--badge-private-color)',
        flexShrink: 0,
      }} />
      {isPublic ? 'PUBLIC' : 'PRIVATE'}
    </span>
  )
}

/* ─── Field ──────────────────────────────────────────────────────────── */

function Field({ label, value, valueStyle }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 2,
      padding: '8px 12px',
      background: 'var(--bg-field)',
      borderRadius: 6,
      border: '1px solid var(--border-private)',
    }}>
      <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-label)' }}>
        {label}
      </span>
      <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', wordBreak: 'break-all', ...valueStyle }}>
        {value}
      </span>
    </div>
  )
}

function PublicField({ label, value, valueStyle }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 2,
      padding: '8px 12px',
      background: 'var(--bg-public-field)',
      borderRadius: 6,
      border: '1px solid var(--border-public)',
    }}>
      <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(0,212,200,0.5)' }}>
        {label}
      </span>
      <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', wordBreak: 'break-all', ...valueStyle }}>
        {value}
      </span>
    </div>
  )
}

/* ─── Animated score bar ─────────────────────────────────────────────── */

function ScoreBar({ label, score, color = 'var(--cyan)', animate }) {
  const [displayed, setDisplayed] = useState(animate ? 0 : score)
  const started = useRef(false)

  useEffect(() => {
    if (!animate) { setDisplayed(score); return }
    if (started.current) return
    started.current = true
    let start = null
    const duration = 900
    function step(ts) {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setDisplayed(Math.round(ease * score))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [animate, score])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontSize: 11, color: 'rgba(0,212,200,0.6)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {label}
        </span>
        <span style={{ fontSize: 22, fontWeight: 700, color, letterSpacing: '-0.02em' }}>
          {displayed}<span style={{ fontSize: 12, fontWeight: 400, opacity: 0.6 }}>/100</span>
        </span>
      </div>
      <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${displayed}%`,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          transition: 'width 0.05s linear',
        }} />
      </div>
    </div>
  )
}

/* ─── TX line ────────────────────────────────────────────────────────── */

function TxLine({ label, hash }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8,
      padding: '5px 0',
      borderBottom: '1px solid rgba(0,212,200,0.06)',
    }}>
      <span style={{ fontSize: 10, color: 'rgba(0,212,200,0.5)', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
        {label}
      </span>
      <span style={{ fontSize: 10, color: 'var(--text-muted)', ...mono }}>
        {truncate(hash)}
      </span>
    </div>
  )
}

/* ─── PNG placeholder ────────────────────────────────────────────────── */

function PngPlaceholder({ label, ratio = '2/1' }) {
  return (
    <div style={{
      width: '100%', aspectRatio: ratio,
      border: '1px dashed rgba(100,160,220,0.15)',
      borderRadius: 6,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4,
      background: 'rgba(255,255,255,0.012)',
    }}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ opacity: 0.25 }}>
        <rect x="2" y="2" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1"/>
        <path d="M2 13l4-4 3 3 4-5 5 6" stroke="currentColor" strokeWidth="1" strokeLinejoin="round"/>
        <circle cx="13" cy="7" r="1.5" fill="currentColor"/>
      </svg>
      <span style={{ fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.06em', textAlign: 'center' }}>
        {label}
      </span>
    </div>
  )
}

/* ─── Action button ──────────────────────────────────────────────────── */

function ActionButton({ children, variant = 'private', done, onClick, doneLabel }) {
  const isPublic = variant === 'public'
  const color = isPublic ? 'var(--cyan)' : 'var(--badge-private-color)'
  const borderColor = isPublic ? 'var(--border-public)' : 'var(--border-accent)'

  if (done) {
    return (
      <div style={{
        width: '100%', padding: '10px 16px', borderRadius: 7,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        border: `1px solid rgba(62,207,142,0.3)`,
        background: 'rgba(62,207,142,0.07)',
        color: 'var(--green)',
        fontSize: 12, fontWeight: 600, letterSpacing: '0.04em',
      }}>
        <span>✓</span>
        {doneLabel || children}
      </div>
    )
  }

  return (
    <button
      onClick={onClick}
      style={{
        width: '100%', padding: '10px 16px', borderRadius: 7,
        border: `1px solid ${borderColor}`,
        background: isPublic ? 'var(--cyan-faint)' : 'rgba(100,160,220,0.06)',
        color,
        fontSize: 12, fontWeight: 600, letterSpacing: '0.04em',
        cursor: 'pointer', transition: 'all 0.15s ease',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = isPublic ? 'rgba(0,212,200,0.12)' : 'rgba(100,160,220,0.1)'
        e.currentTarget.style.borderColor = isPublic ? 'rgba(0,212,200,0.5)' : 'rgba(100,160,220,0.45)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = isPublic ? 'var(--cyan-faint)' : 'rgba(100,160,220,0.06)'
        e.currentTarget.style.borderColor = borderColor
      }}
    >
      {children}
    </button>
  )
}

/* ─── Panel wrapper ──────────────────────────────────────────────────── */

function Panel({ variant, active, children }) {
  const isPublic = variant === 'public'
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 12,
      padding: '24px 20px',
      borderRadius: 12,
      background: isPublic ? 'var(--bg-public)' : 'var(--bg-panel)',
      border: `1px solid ${active
        ? (isPublic ? 'rgba(0,212,200,0.5)' : 'rgba(100,160,220,0.45)')
        : (isPublic ? 'var(--border-public)' : 'var(--border-private)')}`,
      boxShadow: active
        ? (isPublic
            ? '0 0 32px rgba(0,212,200,0.12), 0 4px 32px rgba(0,0,0,0.3)'
            : '0 0 32px rgba(100,160,220,0.1), 0 4px 32px rgba(0,0,0,0.3)')
        : (isPublic
            ? '0 4px 32px rgba(0,0,0,0.3)'
            : '0 4px 32px rgba(0,0,0,0.3)'),
      flex: 1, minWidth: 0,
      transition: 'border-color 0.3s, box-shadow 0.3s',
    }}>
      {children}
    </div>
  )
}

function PanelHeader({ title, subtitle, badge }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 2 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
          {title}
        </span>
        <Badge variant={badge} />
      </div>
      <span style={{ fontSize: 18, fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
        {subtitle}
      </span>
    </div>
  )
}

function StatusChip({ text, color = 'var(--text-secondary)' }) {
  return (
    <div style={{
      padding: '7px 12px', borderRadius: 6,
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.06)',
      fontSize: 11, color, fontStyle: 'italic', letterSpacing: '0.02em',
    }}>
      {text}
    </div>
  )
}

/* ─── Narrative bridge ───────────────────────────────────────────────── */

function NarrativeBridge({ active }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 6, minWidth: 52, flexShrink: 0, paddingTop: 60,
    }}>
      <span style={{ fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: active ? 'var(--text-secondary)' : 'var(--text-muted)', textAlign: 'center', lineHeight: 1.4, transition: 'color 0.3s' }}>
        Rich<br/>private<br/>state
      </span>
      <div style={{ width: 1, height: 20, background: `linear-gradient(to bottom, ${active ? 'var(--text-secondary)' : 'var(--text-muted)'}, transparent)`, transition: 'background 0.3s' }} />
      <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
        <path d="M7 8L0 0h14L7 8z" fill={active ? 'var(--text-secondary)' : 'var(--text-muted)'} fillOpacity={active ? '0.6' : '0.3'} style={{ transition: 'fill 0.3s' }} />
      </svg>
      <div style={{ height: 4 }} />
      <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
        <path d="M7 0L14 8H0L7 0z" fill="var(--cyan)" fillOpacity={active ? '0.5' : '0.18'} style={{ transition: 'fill-opacity 0.3s' }} />
      </svg>
      <div style={{ width: 1, height: 20, background: `linear-gradient(to top, var(--cyan), transparent)`, opacity: active ? 0.7 : 0.3, transition: 'opacity 0.3s' }} />
      <span style={{ fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: active ? 'rgba(0,212,200,0.8)' : 'rgba(0,212,200,0.4)', textAlign: 'center', lineHeight: 1.4, transition: 'color 0.3s' }}>
        Verified<br/>public<br/>signal
      </span>
    </div>
  )
}

/* ─── APP ROOT ───────────────────────────────────────────────────────── */

export default function App() {
  const [step, setStep] = useState(0)      // 0 = idle, 1 = supplier done, 2 = buyer done, 3 = attested
  const [toast, setToast] = useState(null)

  function showToast(msg) {
    setToast(msg)
  }

  function advanceTo(n) {
    setStep(n)
    const messages = [
      null,
      'Supply tokenized on Privacy Node A',
      'Demand intent submitted on Privacy Node B',
      'AI attestation published on public chain',
    ]
    if (messages[n]) showToast(messages[n])
  }

  const supplierDone = step >= 1
  const buyerDone    = step >= 2
  const publicDone   = step >= 3

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 20% 0%, rgba(14,30,60,0.8) 0%, transparent 60%), var(--bg-root)',
      display: 'flex', flexDirection: 'column',
    }}>

      {/* Header */}
      <header style={{
        padding: '20px 40px 16px',
        borderBottom: '1px solid rgba(100,160,220,0.07)',
        display: 'flex', flexDirection: 'column', gap: 4,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
              ShadowMine
            </span>
            <span style={{ fontSize: 11, fontWeight: 400, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Privacy-First Dark Pool
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <DemoStepper currentStep={step} onStep={advanceTo} />
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '5px 12px', borderRadius: 20,
              background: 'rgba(62,207,142,0.07)',
              border: '1px solid rgba(62,207,142,0.15)',
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 6px var(--green)' }} />
              <span style={{ fontSize: 11, color: 'var(--green)', fontWeight: 500, letterSpacing: '0.06em' }}>
                Rayls Testnet
              </span>
            </div>
          </div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', fontStyle: 'italic', maxWidth: 560 }}>
          Industrial buyers discover critical mineral suppliers without revealing strategic demand.
        </p>
      </header>

      {/* Legend */}
      <div style={{ padding: '10px 40px', display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 24, height: 3, borderRadius: 2, background: 'var(--badge-private-color)', opacity: 0.5 }} />
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Private nodes — full detail, zero market exposure</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 24, height: 3, borderRadius: 2, background: 'var(--cyan)', opacity: 0.6 }} />
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Public chain — verified signal only</span>
        </div>
      </div>

      {/* 3-column main */}
      <main style={{
        flex: 1, display: 'flex',
        padding: '0 32px 40px',
        gap: 0, alignItems: 'flex-start',
      }}>

        {/* Supplier panel */}
        <Panel variant="private" active={step === 1}>
          <PanelHeader title="Privacy Node A" subtitle="AusRare Mining Ltd" badge="private" />
          <PngPlaceholder label="PNG placeholder — mineral asset visual" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            <Field label="Material"  value="NdPr oxide" />
            <Field label="Purity"    value="99.5%" />
            <Field label="Quantity"  value="500 t" />
            <Field label="Origin"    value="Australia" />
            <Field label="Warehouse" value="Perth" />
            <Field label="Node"      value="Privacy Node A" />
          </div>
          <StatusChip
            text={supplierDone ? 'Supply registered — token minted' : 'Private data — invisible to the market'}
            color={supplierDone ? 'var(--green)' : 'var(--text-secondary)'}
          />
          <ActionButton
            variant="private"
            done={supplierDone}
            doneLabel="Supply tokenized on Privacy Node"
            onClick={() => advanceTo(1)}
          >
            Tokenize on Privacy Node
          </ActionButton>
        </Panel>

        <NarrativeBridge active={step >= 2} />

        {/* Buyer panel */}
        <Panel variant="private" active={step === 2}>
          <PanelHeader title="Privacy Node B" subtitle="EuroMotors GmbH" badge="private" />
          <PngPlaceholder label="PNG placeholder — industrial demand visual" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            <Field label="Material"        value="NdPr oxide" />
            <Field label="Min purity"      value="99%" />
            <Field label="Min quantity"    value="200 t" />
            <Field label="Delivery window" value="H2-2026" />
            <Field label="Region"          value="Europe" />
            <Field label="Node"            value="Privacy Node B" />
          </div>
          <StatusChip
            text={buyerDone ? 'Demand intent submitted — confidential' : 'Confidential demand intent'}
            color={buyerDone ? 'var(--green)' : 'var(--text-secondary)'}
          />
          <ActionButton
            variant="private"
            done={buyerDone}
            doneLabel="Demand Intent Created"
            onClick={() => advanceTo(2)}
            disabled={!supplierDone}
          >
            {supplierDone ? 'Submit Demand Intent' : 'Submit Demand Intent'}
          </ActionButton>
        </Panel>

        <NarrativeBridge active={step >= 3} />

        {/* Public panel */}
        <Panel variant="public" active={step === 3}>
          <PanelHeader title="Rayls Public Chain" subtitle="Public Attestation" badge="public" />
          <PngPlaceholder label="PNG placeholder — public attestation visual" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <PublicField label="Public Supply Mirror" value="100 NDPR tokens" />
            <PublicField label="Material" value="NdPr oxide" />
            <PublicField label="AI Agent"
              value={truncate('0x734d19425119a15c30c6De00Fe2b980af4aec530', 10, 8)}
              valueStyle={{ ...mono, fontSize: 12 }}
            />
            <PublicField label="Attestation Contract"
              value={truncate('0xcF604A565E9DdCd0aB1D57E595019d2d633fcacc', 10, 8)}
              valueStyle={{ ...mono, fontSize: 12 }}
            />
          </div>

          {/* Scores */}
          <div style={{
            padding: '14px', background: 'var(--bg-public-field)',
            borderRadius: 8, border: '1px solid var(--border-public)',
            display: 'flex', flexDirection: 'column', gap: 14,
            opacity: publicDone ? 1 : 0.35,
            transition: 'opacity 0.5s',
          }}>
            <ScoreBar label="Compliance score" score={85} color="var(--cyan)"  animate={publicDone} />
            <ScoreBar label="Match score"      score={92} color="var(--green)" animate={publicDone} />
          </div>

          {/* Approved */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 14px',
            background: publicDone ? 'var(--green-faint)' : 'rgba(255,255,255,0.02)',
            border: `1px solid ${publicDone ? 'rgba(62,207,142,0.2)' : 'rgba(255,255,255,0.05)'}`,
            borderRadius: 7, transition: 'all 0.5s',
          }}>
            <span style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: publicDone ? 'rgba(62,207,142,0.7)' : 'var(--text-muted)' }}>
              Match Approved
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {publicDone && (
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 8px var(--green)' }} />
              )}
              <span style={{ fontSize: 13, fontWeight: 700, color: publicDone ? 'var(--green)' : 'var(--text-muted)' }}>
                {publicDone ? 'TRUE' : '—'}
              </span>
            </div>
          </div>

          {/* TX hashes */}
          <div style={{
            padding: '10px 12px', background: 'rgba(0,0,0,0.2)',
            borderRadius: 6, border: '1px solid rgba(0,212,200,0.06)',
            opacity: publicDone ? 1 : 0.3, transition: 'opacity 0.5s',
          }}>
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>
              On-chain transactions
            </span>
            <TxLine label="Deploy AIAttestation"  hash="0xa54e6ec5ceab129ec9511724ee134721a2949d08c1da0e2fe30fb61af20fbf5a" />
            <TxLine label="AuthorizeAgent"         hash="0x16f75ae6478722211d387abaa7725b96ec0a573357aab69fed79be1aac6d89d4" />
            <TxLine label="CreateAIAttestation"    hash="0x1213eec0a5725137b29b292f07288cb3a0ee1920a49909c830ce9fcbea1075a0" />
          </div>

          <ActionButton
            variant="public"
            done={publicDone}
            doneLabel="Verified on Public Chain"
            onClick={() => advanceTo(3)}
          >
            {buyerDone ? 'Run AI Attestation' : 'Run AI Attestation'}
          </ActionButton>
        </Panel>
      </main>

      {/* Footer */}
      <footer style={{
        padding: '12px 40px',
        borderTop: '1px solid rgba(100,160,220,0.06)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
          Built on Rayls — Parfin Privacy Infrastructure
        </span>
        <span style={{ fontSize: 10, color: 'var(--text-muted)', ...mono }}>
          AIAttestation: 0xcF604A565E9DdCd0aB1D57E595019d2d633fcacc
        </span>
      </footer>

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  )
}
