import { useEffect, useState } from 'react'
import './style.css'
import api from '../../services/api'

export default function UsuariosPage() {
  // CRIANDO UMA LISTA PARA CARREGAR OS DADOS DO BANCO DE DADOS.
  const [usuarios, setUsuarios] = useState([])

  // FUNÇÃO PARA CARREGAR OS DADOS DOS USUÁRIOS.
  useEffect(() => {
    async function carregarDados() {
      try {
        const response = await api.get('/clientes')
        setUsuarios(response.data)
      } catch (error) {
        console.log('Erro ao buscar dados dos usuários', error)
      }
    }
    carregarDados()
  }, [])

  return (
    <section className="usuarios-page">
      <header className="page-heading">
        <span className="page-eyebrow">Base de dados</span>
        <h1>Usuários cadastrados</h1>
        <p>Consulte os usuários cadastrados no sistema.</p>
      </header>

      <ul className="usuarios-lista">
        {usuarios.map(usuario => (
          <li className="usuario-card" key={usuario.email}>
            <div className="usuario-avatar" aria-hidden="true">
              {usuario.nome?.charAt(0).toUpperCase()}
            </div>
            <div className="usuario-info">
              <strong>{usuario.nome}</strong>
              <span>{usuario.email}</span>
              <span>{usuario.telefone}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )

}