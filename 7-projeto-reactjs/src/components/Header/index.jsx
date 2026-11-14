import './styles.css'

export default function Header() {
  return (
    <header className="site-header">
      <div className="brand-group">
        <div className="brand-mark">S</div>
        <div className="brand-copy">
          <span className="brand-tag">SENAI</span>
          <p>Sistema de Gestão de Clientes</p>
        </div>
      </div>

      <nav className="main-nav" aria-label="Menu principal">
        <a href="#inicio">Início</a>
        <a href="#servicos">Serviços</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  )
}