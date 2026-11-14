import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'

function App() {
  return (
    <div className="app-shell">
      <Header />

      <main className="page-main">
        <section className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow">Educação e inovação</span>
            <h1>MEU PROJETO</h1>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae corrupti a cum eaque. Incidunt quibusdam harum amet. Vel, doloremque animi. Modi doloremque tempore iusto repellendus ducimus, alias laborum placeat magni.
            </p>

            <div className="cta-group">
              <button type="button" className="primary-btn">Saiba mais</button>
              <button type="button" className="secondary-btn">Fale conosco</button>
            </div>
          </div>

          <div className="hero-panel" aria-label="Resumo do projeto">
            <div className="stat-box">
              <strong>+30%</strong>
              <span>eficiência</span>
            </div>
            <div className="stat-box">
              <strong>24/7</strong>
              <span>suporte</span>
            </div>
            <div className="stat-box highlight">
              <strong>100%</strong>
              <span>inovação</span>
            </div>
          </div>
        </section>

        <section className="features-grid" aria-label="Principais diferenciais">
          <article className="feature-card">
            <span className="feature-icon">01</span>
            <h2>Gestão eficiente</h2>
            <p>Organize processos e acompanhe resultados com foco em produtividade.</p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">02</span>
            <h2>Tecnologia aplicada</h2>
            <p>Soluções modernas que conectam informação, pessoas e estratégia.</p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">03</span>
            <h2>Aprendizado contínuo</h2>
            <p>Fortaleça competências e destaque-se em um mercado em constante evolução.</p>
          </article>
        </section>
      </main>

      {/* RODAPÉ */}
      <Footer />
    </div>
  )
}

export default App
