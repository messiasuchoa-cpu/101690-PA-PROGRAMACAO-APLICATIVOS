import './styles.css'
import piraoImage from '../../assets/pirao-1080.jpg'
import promoImage from '../../assets/image-4.jpg'

const dishes = [
  {
    name: 'Tostado caprese',
    description: 'Pão tostado com requeijão, tomate tostado e molho de manjericão.',
    category: 'Entradas',
    prices: [{ value: 'R$ 14,00' }],
  },
  {
    name: 'Caldo verde',
    description: 'Caldo de aipim com linguiça calabresa, bacon e charque, com pão tostado.',
    category: 'Entradas',
    prices: [{ value: 'R$ 12,00' }],
  },
  {
    name: 'Omelete de camarão',
    description: 'Omelete recheado com camarões, finalizado com tomate e pesto de manjericão.',
    category: 'Entradas',
    prices: [{ value: 'R$ 18,00' }],
  },
  {
    name: 'Risotto de camarão',
    description: 'Feito com abóbora e camarões, finalizado com tomate confitado.',
    category: 'Principais fixos',
    prices: [{ value: 'R$ 42,00' }],
  },
  {
    name: 'Bife ancho / miolo de alcatra com fettuccine',
    description: 'Carne grelhada na frigideira, finalizada com molho pesto e acompanhada de fettuccine ao molho de queijo.',
    category: 'Principais fixos',
    prices: [{ value: 'R$ 45,00' }],
  },
  {
    name: 'Fettuccine ao camarão',
    description: 'Massa ao molho de camarão finalizado com tomate confitado.',
    category: 'Principais fixos',
    prices: [{ label: 'Individual', value: 'R$ 39,00' }, { label: 'Comercial', value: 'R$ 75,00' }],
  },
  {
    name: 'Nhoque ao pomodoro e coalho',
    description: 'Nhoque feito na casa ao molho pomodoro, queijo coalho maçaricado e molho de manjericão.',
    category: 'Vegetariano',
    prices: [{ value: 'R$ 32,00' }],
  },
  {
    name: 'Pirão de aipim — misto',
    description: 'Acompanha charque, bacon, linguiça calabresa e fumeiro.',
    category: 'Pirão de aipim',
    prices: [{ label: 'Individual', value: 'R$ 30,00' }, { label: 'Comercial', value: 'R$ 60,00' }],
  },
  {
    name: 'Pirão de aipim — carne do sol',
    description: 'Pirão de aipim servido com carne do sol.',
    category: 'Pirão de aipim',
    prices: [{ label: 'Individual', value: 'R$ 38,00' }, { label: 'Comercial', value: 'R$ 70,00' }],
  },
  {
    name: 'Pirão de aipim — camarão ao molho',
    description: 'Pirão de aipim servido com camarão ao molho.',
    category: 'Pirão de aipim',
    prices: [{ label: 'Individual', value: 'R$ 39,00' }, { label: 'Comercial', value: 'R$ 75,00' }],
  },
]

export function HomePage() {
  return (
    <>
      <section className="hero-section" id="inicio">
        <div className="hero-content">
          <span className="eyebrow"><span className="eyebrow-line" /> Cozinha contemporânea</span>
          <h1>Seu paladar<br />merece essa <em>combinação.</em></h1>
          <p>Receitas feitas com carinho, ingredientes selecionados e combinações irresistíveis para compartilhar bons momentos.</p>
          <a className="primary-button" href="#cardapio">Explore o cardápio <span aria-hidden="true">↓</span></a>
          <div className="hero-note"><span className="note-dot" /> Uma experiência para sentir, provar e lembrar</div>
        </div>
        <div className="hero-image" role="img" aria-label="Ambiente acolhedor de um restaurante" />
        <div className="hero-index" aria-hidden="true">01 — 03</div>
      </section>

      <section className="intro-section" id="conceito">
        <div className="section-kicker">01 / Nossa essência</div>
        <div className="intro-copy">
          <h2>O melhor da cozinha acontece quando <em>culturas se encontram.</em></h2>
          <p>No Fusion, cada prato é preparado para valorizar bons ingredientes e sabores que combinam. Um convite para reunir quem você gosta em volta da mesa.</p>
          <a className="text-link" href="#cardapio">Conheça nossa cozinha <span aria-hidden="true">↗</span></a>
        </div>
        <div className="intro-stamp" aria-label="Feito para compartilhar">
          <span>feito para</span>
          <strong>compartilhar</strong>
          <span aria-hidden="true">✳</span>
        </div>
      </section>

      <section className="menu-section" id="cardapio">
        <div className="menu-heading">
          <div>
            <div className="section-kicker">02 / À mesa</div>
            <h2>Um pouco de <em>tudo.</em></h2>
          </div>
          <p>Entradas, pratos principais e o nosso<br />tradicional pirão de aipim.</p>
        </div>

        <div className="menu-table" role="table" aria-label="Cardápio e preços">
          {dishes.map((dish, index) => (
            <div className="dish-row" role="row" key={dish.name}>
              <div className="dish-info" role="cell">
                {(index === 0 || dishes[index - 1].category !== dish.category) && (
                  <span className="dish-category">{dish.category}</span>
                )}
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
              </div>
              <div className="dish-prices" role="cell">
                {dish.prices.map((price) => (
                  <span className="dish-price" key={`${price.label || 'single'}-${price.value}`}>
                    {price.label && <span className="price-label">{price.label}</span>}
                    {price.value}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="menu-note">Preços conforme o cardápio. Consulte a disponibilidade dos pratos diretamente com o restaurante.</p>
      </section>

      <section className="pirao-feature" aria-label="Pirão de aipim Fusion">
        <img className="pirao-photo" src={piraoImage} alt="Prato de pirão de aipim com acompanhamentos" />
        <div>
          <div className="section-kicker">Especialidade da casa</div>
          <h2>Nosso pirão<br />de <em>aipim.</em></h2>
          <p>Escolha seu acompanhamento favorito: misto, carne do sol ou camarão ao molho.</p>
          <a className="text-link" href="#cardapio">Confira as opções e preços <span aria-hidden="true">↑</span></a>
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-mark" aria-hidden="true">✳</div>
        <div>
          <div className="section-kicker">03 / Sua mesa está esperando</div>
          <h2>Seu paladar merece<br /><em>essa combinação.</em></h2>
        </div>
      </section>

      <section className="promo-section" aria-label="Novidades do Fusion">
        <img src={promoImage} alt="Fusion Restaurante — novidades em breve" />
      </section>
    </>
  )
}