import './styles.css'

export default function Rodape() {
    return (
        <footer>
            <p>&copy; {new Date().getFullYear()} - Contabilidade simples</p>
            <p>Todos os direitos reservados.</p>
        </footer>
    )
}