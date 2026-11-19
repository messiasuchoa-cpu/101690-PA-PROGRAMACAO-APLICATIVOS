import './styles.css'

export default function HomePage() {
    return (
        <main className="page page-home">
            <div className="page-content">
                <span className="eyebrow">Contabilidade descomplicada</span>
                <h1>Bem-vindo à Contabilidade Simples</h1>
                <p>
                    Oferecemos soluções contábeis modernas, claras e feitas para cuidar da sua empresa enquanto você cuida do seu negócio.
                </p>
                <div className="hero-actions">
                    <a className="button-primary" href="/servicos">Conheça nossos serviços</a>
                    <a className="button-secondary" href="/sobre-nos">Sobre nós</a>
                </div>
            </div>
        </main>
    )
}