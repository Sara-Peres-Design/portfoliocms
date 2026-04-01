'use client'

import { useState, useEffect } from 'react'

export interface Post {
  src: string
  tag: string
  title: string
  desc: string
  process: string
  portrait?: boolean
}

interface Section {
  tag: string
  count: string
  posts: Post[]
  startIdx: number
}

interface SocialMediaGridProps {
  sections: Section[]
  allPosts: Post[]
}

export default function SocialMediaGrid({ sections, allPosts }: SocialMediaGridProps) {
  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!open) return
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowLeft') nav(-1)
      if (e.key === 'ArrowRight') nav(1)
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  })

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const openLb = (i: number) => { setIdx(i); setOpen(true) }
  const nav = (dir: number) => setIdx((prev) => (prev + dir + allPosts.length) % allPosts.length)

  const p = allPosts[idx]

  return (
    <>
      {sections.map((section, si) => (
        <div key={si} className="tag-section reveal">
          <div className="tag-header">
            <span className="tag-pill">{section.tag}</span>
            <span className="tag-count">{section.count}</span>
          </div>
          <div className="posts-grid">
            {section.posts.map((post, pi) => (
              <div
                key={pi}
                className={`post-card${post.portrait ? ' portrait' : ''}`}
                onClick={() => openLb(section.startIdx + pi)}
              >
                <img className="post-thumb" src={post.src} alt={post.title} />
                <div className="post-hover-overlay">
                  <div className="hover-view-btn">Ver completo</div>
                  <div className="hover-info-btn">Mais informações ›</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div
        id="lightbox"
        className={open ? 'open' : ''}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      >
        <button className="lb-close" onClick={() => setOpen(false)}>✕</button>
        <button className="lb-nav lb-prev" onClick={() => nav(-1)}>‹</button>
        <button className="lb-nav lb-next" onClick={() => nav(1)}>›</button>
        <div className="lb-inner">
          <div className="lb-img-wrap">
            <img id="lb-img" src={p?.src || ''} alt={p?.title || ''} />
          </div>
          <div className="lb-info">
            <div className="lb-tag">{p?.tag}</div>
            <div className="lb-title">{p?.title}</div>
            <div className="lb-divider"></div>
            <div>
              <div className="lb-label">Sobre o post</div>
              <div className="lb-text">{p?.desc}</div>
            </div>
            <div>
              <div className="lb-label">Processo criativo</div>
              <div className="lb-text">{p?.process}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
