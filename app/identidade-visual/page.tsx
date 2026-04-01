import Link from 'next/link'
import RevealObserver from '@/components/RevealObserver'
import SubpageFooter from '@/components/SubpageFooter'
import IVProjectCard from '@/components/IVProjectCard'
import { client, urlFor } from '@/lib/sanity'

export const revalidate = 60

// ── Galerias hardcoded de fallback ───────────────────────────────────────────
function BrBikeGallery() {
  return (
    <>
      <div className="iv-gallery" style={{ gridTemplateColumns: '1fr', marginBottom: '1rem' }}>
        <div className="iv-gallery-item natural">
          <img src="/assets/br_bike/lugar.png" alt="BR Bike Fachada" />
          <div className="gallery-overlay"><span className="gallery-caption">Mockup de fachada — presença impactante no ponto de venda com a identidade em escala real</span></div>
        </div>
      </div>
      <div className="iv-gallery iv-gallery-3col" style={{ marginBottom: '2.5rem' }}>
        <div className="iv-gallery-item"><img src="/assets/br_bike/cartao_frente.png" alt="Cartão Frente" /><div className="gallery-overlay"><span className="gallery-caption">Cartão de visita — frente com logo e paleta principal</span></div></div>
        <div className="iv-gallery-item"><img src="/assets/br_bike/cartao_tras.png" alt="Cartão Verso" /><div className="gallery-overlay"><span className="gallery-caption">Cartão de visita — verso com dados de contato estruturados</span></div></div>
        <div className="iv-gallery-item"><img src="/assets/br_bike/camisa.png" alt="Camisa BR Bike" /><div className="gallery-overlay"><span className="gallery-caption">Uniforme operacional — aplicação da marca em camiseta</span></div></div>
        <div className="iv-gallery-item" style={{ gridColumn: 'span 3' }}><img src="/assets/br_bike/adesivo.png" alt="Adesivo BR Bike" style={{ maxHeight: '140px' }} /><div className="gallery-overlay"><span className="gallery-caption">Adesivo circular — versão compacta da marca para aplicação em produtos e veículos</span></div></div>
      </div>
    </>
  )
}

function EHorizonGallery() {
  return (
    <>
      <div className="iv-gallery" style={{ gridTemplateColumns: '1fr', marginBottom: '1rem' }}>
        <div className="iv-gallery-item natural">
          <img src="/assets/e-horizon/games.png" alt="E-Horizon Games Banner" />
          <div className="gallery-overlay"><span className="gallery-caption">Aplicação gaming — banner para plataforma de esports, identidade em contexto competitivo</span></div>
        </div>
      </div>
      <div className="iv-gallery iv-gallery-2col" style={{ marginBottom: '2.5rem', alignItems: 'start' }}>
        <div className="iv-gallery-item natural"><img src="/assets/e-horizon/mockup.png" alt="E-Horizon Mockup" style={{ width: '100%', height: 'auto', maxHeight: 'none' }} /><div className="gallery-overlay"><span className="gallery-caption">Mockup de aplicação — visão geral completa da identidade em uso</span></div></div>
        <div className="iv-gallery-item natural"><img src="/assets/e-horizon/banner.jpg" alt="E-Horizon Banner YouTube" style={{ width: '100%', height: 'auto', maxHeight: 'none' }} /><div className="gallery-overlay"><span className="gallery-caption">Banner YouTube eSports — identidade aplicada em formato vertical para canal de esports</span></div></div>
      </div>
    </>
  )
}

// ── Galeria dinâmica (Sanity) ─────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function SanityGallery({ items }: { items: any[] }) {
  if (!items || items.length === 0) return null

  // Separar imagens em linhas: "full" vira linha própria, "normal" agrupa com as vizinhas
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rows: { type: 'full' | 'grid'; items: any[] }[] = []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let gridBuffer: any[] = []

  const flushGrid = () => {
    if (gridBuffer.length > 0) {
      rows.push({ type: 'grid', items: [...gridBuffer] })
      gridBuffer = []
    }
  }

  for (const item of items) {
    if (item.layout === 'full') {
      flushGrid()
      rows.push({ type: 'full', items: [item] })
    } else {
      gridBuffer.push(item)
      // Agrupar no máximo 3 imagens por linha de grid
      if (gridBuffer.length === 3) flushGrid()
    }
  }
  flushGrid()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderItem = (item: any, i: number) => (
    <div key={i} className="iv-gallery-item natural">
      <img
        src={urlFor(item.image).width(1200).url()}
        alt={item.caption || ''}
        style={{ width: '100%', height: 'auto', maxHeight: 'none' }}
      />
      {item.caption && (
        <div className="gallery-overlay">
          <span className="gallery-caption">{item.caption}</span>
        </div>
      )}
    </div>
  )

  const colClass: Record<number, string> = { 1: '', 2: 'iv-gallery-2col', 3: 'iv-gallery-3col' }

  return (
    <>
      {rows.map((row, ri) =>
        row.type === 'full' ? (
          <div key={ri} className="iv-gallery" style={{ gridTemplateColumns: '1fr', marginBottom: '1rem' }}>
            {renderItem(row.items[0], 0)}
          </div>
        ) : (
          <div key={ri} className={`iv-gallery ${colClass[row.items.length] || ''}`} style={{ marginBottom: '1rem' }}>
            {row.items.map((item, ii) => renderItem(item, ii))}
          </div>
        )
      )}
    </>
  )
}

// ── Fetch Sanity ──────────────────────────────────────────────────────────────
async function getData() {
  try {
    const projects = await client.fetch(
      `*[_type == "identidadeVisual"] | order(order asc) {
        _id, title, tag, brief, attributes, coverImage,
        gallery[]{ image, caption, layout },
        conceptLabel, conceptText, processText,
        colors[]{ hex }
      }`
    )
    return projects || []
  } catch {
    return []
  }
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default async function IdentidadeVisualPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sanityProjects: any[] = await getData()

  return (
    <>
      <RevealObserver />

      <div className="page-header">
        <div className="orb orb-1" style={{ background: 'radial-gradient(circle,#4a90d9 0%,transparent 70%)' }}></div>
        <div className="orb orb-2" style={{ background: 'radial-gradient(circle,#00c8e0 0%,transparent 70%)' }}></div>
        <div className="orb orb-3"></div>
        <p className="page-breadcrumb">
          <Link href="/">Home</Link> &nbsp;/&nbsp; Identidade Visual
        </p>
        <h1 className="page-title"><em>Identidade</em> Visual</h1>
        <p className="page-subtitle">
          Sistemas de marca completos com logo, paleta, aplicações e mockups. Clique em cada projeto para expandir.
        </p>
      </div>

      <div className="page-content">
        {sanityProjects.length > 0 ? (
          sanityProjects.map((p) => (
            <IVProjectCard
              key={p._id}
              id={p._id}
              tag={p.tag || '✦ Identidade Visual'}
              title={p.title || ''}
              brief={p.brief || ''}
              attributes={p.attributes || []}
              coverSrc={p.coverImage ? urlFor(p.coverImage).width(600).url() : ''}
              conceptLabel={p.conceptLabel || 'Conceito'}
              conceptText={p.conceptText || ''}
              processText={p.processText || ''}
              colors={(p.colors || []).map((c: { hex: string }) => ({ hex: c.hex }))}
              gallery={<SanityGallery items={p.gallery || []} />}
            />
          ))
        ) : (
          <>
            <IVProjectCard
              id="brbike"
              tag="✦ Identidade Visual · 2025"
              title="BR Bike"
              brief="Sistema de marca completo para empresa de bicicletas elétricas. Do logo às aplicações físicas — cartão de visita, fachada, uniformes e adesivos."
              attributes={['Velocidade', 'Energia', 'Sustentabilidade', 'Tecnologia']}
              coverSrc="/assets/br_bike/logo.png"
              conceptLabel="Conceito"
              conceptText="Velocidade e inovação como pilares visuais. A identidade transmite energia e tecnologia com minimalismo — garantindo versatilidade em todas as aplicações, do digital ao físico."
              processText="Desenvolvido a partir de briefing focado em mobilidade elétrica urbana. O símbolo une bicicleta e raio elétrico em uma leitura imediata do produto, com tipografia geométrica de alto impacto."
              colors={[{ hex: '#111111' }, { hex: '#FAC709' }, { hex: '#009440' }]}
              gallery={<BrBikeGallery />}
            />
            <IVProjectCard
              id="ehorizon"
              tag="✦ Identidade Visual · 2026"
              title="E-Horizon Studio"
              brief='Identidade para estúdio de gaming e esports. E-Horizon significa "Event Horizon" — o horizonte de eventos de um buraco negro, o ponto de não retorno.'
              attributes={['Gaming', 'Esports', 'Tech', 'Digital']}
              coverSrc="/assets/e-horizon/logo.png"
              conceptLabel="Conceito — Event Horizon"
              conceptText="O horizonte de eventos é o ponto de não retorno de um buraco negro — tudo que cruza esse limiar é inevitavelmente atraído. A marca captura essa força: o círculo em colapso com linhas de velocidade representa o campo gravitacional da marca."
              processText="O projeto partiu da física do buraco negro como metáfora de dominância no espaço competitivo. A tipografia display geométrica bold reforça o caráter ousado. A paleta azul-roxo-ciano remete ao espaço profundo e a telas de alta tecnologia."
              colors={[{ hex: '#3D00EF' }, { hex: '#2A00B1' }, { hex: '#00E8FF' }, { hex: '#FFFFFF', borderColor: 'rgba(200,200,200,0.4)' }]}
              gallery={<EHorizonGallery />}
            />
          </>
        )}
      </div>

      <SubpageFooter />
    </>
  )
}
