import { Link, NavLink } from 'react-router-dom'
import './styles.css'

export default function Cabecalho() {
    return (
        <header>
            <Link to='/'>Contabilidade Simples</Link>

            <nav>
                <NavLink to='/servicos'>Serviços</NavLink>
                <NavLink to='/sobre-nos'>Sobre Nós</NavLink>
            </nav>
        </header>
    )
}