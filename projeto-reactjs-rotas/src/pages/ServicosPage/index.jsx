import './styles.css'

export default function ServicoPage() {
    return (
        <main className="page page-services">
            <div className="page-content">
                <span className="eyebrow">O que fazemos</span>
                <h1>Nossos Serviços</h1>
                <p className="page-intro">Temos diversas soluções criativas para manter suas contas organizadas e sua empresa preparada para crescer.</p>

                <div className="service-grid">
                    <article><span>01</span><h2>Contabilidade</h2><p>Rotinas fiscais, contábeis e relatórios claros para uma gestão segura.</p></article>
                    <article><span>02</span><h2>Consultoria</h2><p>Análise estratégica para apoiar decisões e identificar novas oportunidades.</p></article>
                    <article><span>03</span><h2>Folha de pagamento</h2><p>Gestão completa de salários, benefícios e obrigações trabalhistas.</p></article>
                </div>
            </div>
        </main>
    )
}