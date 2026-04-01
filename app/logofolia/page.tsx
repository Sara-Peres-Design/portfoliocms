import Link from 'next/link'
import { client, urlFor } from '@/lib/sanity'
import RevealObserver from '@/components/RevealObserver'
import SubpageFooter from '@/components/SubpageFooter'

export const revalidate = 60

const defaultLogos = [
  { _id: 'd1', name: 'E-Horizon Studio', category: 'Gaming · Tech · Studio',           glowColor: 'glow-blue',   description: 'O símbolo do horizonte de eventos — o ponto de não retorno de um buraco negro. Círculo em colapso com linhas de aceleração transmitem inovação e ambição no universo digital.', imagePath: '/assets/logos/e_horizon.png' },
  { _id: 'd2', name: 'Jefferson Peres',  category: 'Marca Pessoal',                    glowColor: 'glow-coral',  description: 'Marca pessoal com script cursivo elegante sobreposto à tipografia display. A combinação transmite força e sofisticação para presença digital profissional.', imagePath: '/assets/logos/jefferson.png' },
  { _id: 'd3', name: 'Neetech',          category: 'Tecnologia · Suporte Técnico',     glowColor: 'glow-cyan',   description: 'Logo para empresa de tecnologia e suporte técnico domiciliar. Minimalismo e clareza comunicam confiabilidade, modernidade e acessibilidade ao cliente.', imagePath: '/assets/logos/neetech.png' },
  { _id: 'd4', name: 'Plume Care',       category: 'Cuidados com a pele · Skin care',  glowColor: 'glow-teal',   description: 'A pena como símbolo central evoca leveza, delicadeza e cuidado. Tipografia refinada em duas escalas reforça a dualidade entre suavidade e profissionalismo.', imagePath: '/assets/logos/plume_care.png' },
  { _id: 'd5', name: 'BR Bike',          category: 'Mobilidade Elétrica',              glowColor: 'glow-orange', description: 'O raio elétrico integrado ao símbolo da bicicleta comunica energia, velocidade e mobilidade sustentável.', imagePath: '/assets/logos/br_bike.png' },
  { _id: 'd6', name: 'Solstício',        category: 'energia solar · sustentabilidade', glowColor: 'glow-amber',  description: 'O leque de raios solares em semicírculo representa abundância, calor e expansão. Símbolo geométrico forte com leitura imediata do conceito de solstício — ponto de máxima luz.', imagePath: '/assets/logos/solsticio.png' },
]

const revealDelays = ['', 'reveal-d1', 'reveal-d2']

async function getLogos() {
  try {
    const logos = await client.fetch(`*[_type == "logo"] | order(order asc)`)
    return logos || []
  } catch {
    return []
  }
}

export default async function LogofoliaPage() {
  const sanityLogos = await getLogos()
  const logos = sanityLogos.length > 0 ? sanityLogos : defaultLogos

  return (
    <>
      <RevealObserver />

      <div className="page-header">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <p className="page-breadcrumb">
          <Link href="/">Home</Link> &nbsp;/&nbsp; Logofólio
        </p>
        <h1 className="page-title">Logo<em>fólio</em></h1>
        <p className="page-subtitle">
          Logotipos criados para pessoas, empresas e projetos acadêmicos · 2024–2026
          <br />Passe o mouse sobre cada logo para ver o conceito e cores.
        </p>
      </div>

      <div className="page-content">
        <div className="logo-project-grid">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {logos.map((logo: any, i: number) => {
            const imgSrc = logo.image ? urlFor(logo.image).width(400).url() : logo.imagePath
            return (
              <div key={logo._id} className={`logo-project-card ${logo.glowColor || 'glow-teal'} reveal ${revealDelays[i % 3]}`}>
                <div className="logo-card-img-area">
                  <img src={imgSrc} alt={logo.name} />
                  <div className="logo-card-overlay">
                    <div className="overlay-title">{logo.name}</div>
                    <div className="overlay-desc">{logo.description}</div>
                    <div className="overlay-colors"></div>
                  </div>
                </div>
                <div className="logo-card-info">
                  <div className="logo-card-name">{logo.name}</div>
                  <div className="logo-card-cat">{logo.category}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <SubpageFooter />
    </>
  )
}
