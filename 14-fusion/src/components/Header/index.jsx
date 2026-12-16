import './styles.css'
import fusionLogo from '../../assets/image-1.jpg'

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Fusion — início">
        <img className="brand-logo" src={fusionLogo} alt="Fusion Restaurante" />
      </a>

      <nav className="main-nav" aria-label="Navegação principal">
        <a href="#inicio">Início</a>
        <a href="#conceito">Nossa essência</a>
        <a href="#cardapio">Cardápio</a>
      </nav>

      <a className="header-action" href="#reservas">Faça sua reserva <span aria-hidden="true">↗</span></a>
    </header>
  )
}
