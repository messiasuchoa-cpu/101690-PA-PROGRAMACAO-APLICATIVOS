import './styles.css'
import fusionLogo from '../../assets/image-1.jpg'

export function Footer() {
  return (
    <footer className="site-footer" id="reservas">
      <div className="footer-main">
        <a className="brand footer-brand" href="#inicio" aria-label="Fusion — início">
          <img className="brand-logo" src={fusionLogo} alt="Fusion Restaurante" />
        </a>
        <p className="footer-slogan">Seu paladar merece essa combinação.</p>
        <div className="footer-contact">
          <h2>Converse com a gente</h2>
          <a href="https://wa.me/557192075412" target="_blank" rel="noreferrer">
            WhatsApp: +55 71 9207-5412
          </a>
          <a href="https://www.instagram.com/fusionrestaurante28/" target="_blank" rel="noreferrer">
            Instagram: @fusionrestaurante28
          </a>
        </div>
        <address className="footer-address">
          Rua Marquês de Santo Amaro, 12, Loja 2, Ribeira<br />
          CEP 40420-510
        </address>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Fusion Restaurante</span>
        <a href="https://www.instagram.com/fusionrestaurante28/" target="_blank" rel="noreferrer">
          @fusionrestaurante28
        </a>
      </div>
    </footer>
  )
}