import { client } from '@/lib/sanity'

const defaults = {
  email: 'saraperes190@gmail.com',
  phone: '5562995504704',
  phoneDisplay: '(62) 99550-4704',
}

async function getSettings() {
  try {
    return await client.fetch(`*[_type == "siteSettings"][0]{ email, phone, phoneDisplay }`)
  } catch {
    return null
  }
}

export default async function SubpageFooter() {
  const s = await getSettings()
  const email = s?.email || defaults.email
  const phone = s?.phone || defaults.phone
  const phoneDisplay = s?.phoneDisplay || defaults.phoneDisplay

  return (
    <footer>
      <div className="orb-f"></div>
      <div className="footer-inner">
        <div className="footer-name grad-text">Sara Peres</div>
        <p className="footer-tagline">Design Gráfico Júnior · Goiânia, GO</p>
        <div className="footer-contact">
          <div>
            <span className="fc-label">E-mail</span>
            <a href={`mailto:${email}`} className="fc-val">{email}</a>
          </div>
          <div>
            <span className="fc-label">WhatsApp</span>
            <a href={`https://wa.me/${phone}`} className="fc-val">{phoneDisplay}</a>
          </div>
        </div>
        <div className="footer-bottom">© 2025 Sara Peres de Souza · Todos os direitos reservados</div>
      </div>
    </footer>
  )
}
