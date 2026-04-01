import Link from 'next/link'
import { client, urlFor } from '@/lib/sanity'
import RevealObserver from '@/components/RevealObserver'

export const revalidate = 60

const defaultLogos = [
  { _id: 'd1', name: 'E-Horizon Studio', year: '2026', imagePath: '/assets/logos/e_horizon.png' },
  { _id: 'd2', name: 'Jefferson Peres',  year: '2025', imagePath: '/assets/logos/jefferson.png' },
  { _id: 'd3', name: 'Neetech',          year: '2026', imagePath: '/assets/logos/neetech.png' },
  { _id: 'd4', name: 'Plume Care',       year: '2024', imagePath: '/assets/logos/plume_care.png' },
  { _id: 'd5', name: 'BR Bike',          year: '2025', imagePath: '/assets/logos/br_bike.png' },
  { _id: 'd6', name: 'Solstício',        year: '2024', imagePath: '/assets/logos/solsticio.png' },
]

const defaultSettings = {
  bio1: 'Formada em Design Gráfico pela UNIP Goiânia, atuo como freelancer e possuo experiência no meio corporativo. Minha missão é transformar ideias em identidades visuais marcantes, aliando criatividade à estratégia de comunicação.',
  bio2: 'Em busca constante de novos desafios, desenvolvo projetos com total criatividade — do conceito à entrega final, cada detalhe é pensado para gerar impacto real.',
  skills: ['Identidade Visual', 'Logotipos', 'Branding', 'Social Media', 'Design Gráfico', 'Freelancer'],
  email: 'saraperes190@gmail.com',
  phone: '5562995504704',
  phoneDisplay: '(62) 99550-4704',
  location: 'Goiânia, Goiás — Brasil',
  tagline: 'Design gráfico júnior · Goiânia, GO · Disponível para novos projetos',
  photo: '/assets/foto/sara.jpeg',
}

async function getData() {
  try {
    const [logos, settings] = await Promise.all([
      client.fetch(`*[_type == "logo"] | order(order asc)[0...6]`),
      client.fetch(`*[_type == "siteSettings"][0]`),
    ])
    return { logos: logos || [], settings: settings || null }
  } catch {
    return { logos: [], settings: null }
  }
}

export default async function HomePage() {
  const { logos: sanityLogos, settings: s } = await getData()
  const logos = sanityLogos.length > 0 ? sanityLogos : defaultLogos
  const settings = s || defaultSettings

  const delays = ['reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3']

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getLogoSrc = (logo: any) =>
    logo.image ? urlFor(logo.image).width(300).url() : logo.imagePath

  const photoSrc =
    settings.photo && typeof settings.photo === 'object'
      ? urlFor(settings.photo).width(600).url()
      : settings.photo || defaultSettings.photo

  return (
    <>
      <RevealObserver />

      {/* ── HERO ── */}
      <section id="hero">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="orb orb-4"></div>
        <p className="hero-eyebrow">
          <span className="spark"></span>&nbsp; Design Gráfico &nbsp;<span className="spark"></span>
        </p>
        <h1 className="hero-title">
          <span className="grad-text">PORT</span><br /><span>FÓLIO</span>
        </h1>
        <p className="hero-subtitle">Sara Peres de Souza &nbsp;·&nbsp; Goiânia, GO</p>
        <Link href="#sobre" className="hero-cta">Explorar trabalhos ↓</Link>
        <div className="scroll-hint">
          <div className="scroll-line"></div>Deslize para baixo
        </div>
      </section>

      {/* ── SOBRE ── */}
      <section id="sobre">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="sobre-grid reveal">
          <div className="sobre-img-wrap">
            <img src={photoSrc} alt="Sara Peres de Souza" className="sobre-img" />
          </div>
          <div>
            <span className="section-label">✦ Sobre mim</span>
            <h2 className="section-title">Designer <em>criativa</em><br />e apaixonada</h2>
            <p className="sobre-text">{settings.bio1 || defaultSettings.bio1}</p>
            <p className="sobre-text">{settings.bio2 || defaultSettings.bio2}</p>
            <div className="sobre-info">
              <span style={{ color: 'white' }}>📍<b>Goiânia, Goiás</b></span>
              <span>
                ✉️ <a href={`mailto:${settings.email || defaultSettings.email}`} style={{ color: 'white' }}>
                  <b>{settings.email || defaultSettings.email}</b>
                </a>
              </span>
              <span>
                📱 <a href={`https://wa.me/${settings.phone || defaultSettings.phone}`} style={{ color: 'white' }}>
                  <b>{settings.phoneDisplay || defaultSettings.phoneDisplay}</b>
                </a>
              </span>
            </div>
            <div className="skills-list">
              {(settings.skills || defaultSettings.skills).map((skill: string, i: number) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJETOS ── */}
      <section id="projetos">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div style={{ maxWidth: '1100px', width: '100%', position: 'relative', zIndex: 1 }}>
          <div className="section-header reveal">
            <span className="section-label">✦ Portfólio</span>
            <h2 className="section-title" style={{ display: 'block' }}>Meus <em>Projetos</em></h2>
            <div className="divider-line"></div>
            <p style={{ fontSize: '.85rem', color: 'var(--subtle)', fontWeight: 200, marginTop: '1.2rem' }}>
              Explore o trabalho por categoria
            </p>
          </div>
          <div className="project-categories">
            <Link href="/logofolia" className="category-card cat-logos reveal reveal-delay-1">
              <div className="card-bg"></div>
              <div className="cat-number">01</div>
              <span className="cat-icon">✦</span>
              <div className="cat-title">Logofólio</div>
              <div className="cat-desc">Logotipos criados para pessoas, empresas e projetos acadêmicos — do conceito ao símbolo.</div>
              <div className="cat-arrow">Ver projetos <span>→</span></div>
            </Link>
            <Link href="/identidade-visual" className="category-card cat-identidade reveal reveal-delay-2">
              <div className="card-bg"></div>
              <div className="cat-number">02</div>
              <span className="cat-icon">◈</span>
              <div className="cat-title">Identidade Visual</div>
              <div className="cat-desc">Sistemas de marca completos: logo, paleta, tipografia, aplicações e mockups.</div>
              <div className="cat-arrow">Ver projetos <span>→</span></div>
            </Link>
            <Link href="/social-media" className="category-card cat-social reveal reveal-delay-3">
              <div className="card-bg"></div>
              <div className="cat-number">03</div>
              <span className="cat-icon">▣</span>
              <div className="cat-title">Social Media</div>
              <div className="cat-desc">Posts e conteúdo visual para redes sociais — criativos, estratégicos e orientados a resultado.</div>
              <div className="cat-arrow">Ver projetos <span>→</span></div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── LOGOFÓLIO PREVIEW ── */}
      <section id="logofólio">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div style={{ maxWidth: '1100px', width: '100%', position: 'relative', zIndex: 1 }}>
          <div className="section-header reveal">
            <span className="section-label">✦ Logos</span>
            <h2 className="section-title" style={{ display: 'block' }}>Logo<em>fólio</em></h2>
            <div className="divider-line"></div>
          </div>
          <div className="logo-grid">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {logos.map((logo: any, i: number) => (
              <div key={logo._id} className={`logo-card reveal ${delays[i % 3]}`}>
                <img src={getLogoSrc(logo)} alt={logo.name} className="logo-img" />
                <div className="logo-name">{logo.name}</div>
                <div className="logo-year">{logo.year}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link
              href="/logofolia"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '.7rem',
                padding: '.9rem 2.4rem', border: '1px solid rgba(255,255,255,.25)',
                borderRadius: '100px', fontSize: '.78rem', letterSpacing: '.2em',
                textTransform: 'uppercase', color: '#fff', textDecoration: 'none',
                background: 'rgba(255,255,255,.06)', transition: 'all .3s',
              }}
            >
              Ver todos os logos →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER / CONTATO ── */}
      <footer id="contato">
        <div className="orb orb-1"></div>
        <div className="footer-name grad-text">Sara Peres</div>
        <p className="footer-tagline">{settings.tagline || defaultSettings.tagline}</p>
        <div className="footer-contact">
          <div className="footer-contact-item">
            <span className="footer-contact-label">E-mail</span>
            <a href={`mailto:${settings.email || defaultSettings.email}`} className="footer-contact-value">
              {settings.email || defaultSettings.email}
            </a>
          </div>
          <div className="footer-contact-item">
            <span className="footer-contact-label">WhatsApp</span>
            <a href={`https://wa.me/${settings.phone || defaultSettings.phone}`} className="footer-contact-value">
              {settings.phoneDisplay || defaultSettings.phoneDisplay}
            </a>
          </div>
          <div className="footer-contact-item">
            <span className="footer-contact-label">Localização</span>
            <span className="footer-contact-value" style={{ cursor: 'default' }}>
              {settings.location || defaultSettings.location}
            </span>
          </div>
        </div>
        <div className="footer-bottom">© 2025 Sara Peres de Souza &nbsp;·&nbsp; Todos os direitos reservados</div>
      </footer>
    </>
  )
}
