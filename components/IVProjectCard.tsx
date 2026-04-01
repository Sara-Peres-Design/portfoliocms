'use client'

import { useState, useRef, useEffect } from 'react'

interface ColorSwatch {
  hex: string
  borderColor?: string
}

interface IVProjectCardProps {
  id: string
  tag: string
  title: string
  brief: string
  attributes: string[]
  coverSrc: string
  conceptLabel?: string
  conceptText: string
  processText: string
  colors: ColorSwatch[]
  gallery: React.ReactNode
}

export default function IVProjectCard({
  id, tag, title, brief, attributes, coverSrc,
  conceptLabel, conceptText, processText, colors, gallery,
}: IVProjectCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    if (!expanded) {
      setExpanded(true)
      setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    } else {
      setExpanded(false)
    }
  }

  return (
    <div
      ref={ref}
      className={`iv-project reveal${visible ? ' visible' : ''}${expanded ? ' expanded' : ''}`}
      id={`proj-${id}`}
    >
      <div className="iv-preview" onClick={toggle}>
        <div className="iv-cover">
          <img src={coverSrc} alt={title} />
        </div>
        <div className="iv-preview-content">
          <span className="iv-tag">{tag}</span>
          <h2 className="iv-title">{title}</h2>
          <p className="iv-brief">{brief}</p>
          <div className="iv-attrs">
            {attributes.map((attr, i) => (
              <span key={i} className="attr-pill">{attr}</span>
            ))}
          </div>
          <button className="iv-expand-btn">
            Ver projeto completo <span className="iv-expand-arrow">↓</span>
          </button>
        </div>
      </div>
      <div className="iv-expanded">
        <div className="iv-expanded-inner">
          {gallery}
          <div className="iv-info-grid">
            <div>
              <div className="iv-info-label">{conceptLabel || 'Conceito'}</div>
              <div className="iv-info-text">{conceptText}</div>
            </div>
            <div>
              <div className="iv-info-label">Processo</div>
              <div className="iv-info-text">{processText}</div>
            </div>
            <div>
              <div className="iv-info-label">Paleta de Cores</div>
              <div className="color-swatches">
                {colors.map((c, i) => (
                  <div key={i} className="color-swatch">
                    <div
                      className="swatch-dot"
                      style={{ background: c.hex, ...(c.borderColor ? { borderColor: c.borderColor } : {}) }}
                    ></div>
                    <span className="swatch-hex">{c.hex}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
