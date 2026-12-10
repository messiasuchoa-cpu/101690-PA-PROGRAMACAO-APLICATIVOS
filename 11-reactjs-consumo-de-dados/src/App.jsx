import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cabecalho from './components/Cabecalho'
import Rodape from './components/Rodape'
import HomePage from './pages/HomePage'
import CadastrarPage from './pages/CadastrarPage'
import UsuariosPage from './pages/UsuariosPage'
import PaginaNaoEncontrada from './pages/PaginaNaoEncontrada'

function App() {

  return (
    <>
      <BrowserRouter>
        <Cabecalho />
        <main>
          <Routes>
            <Route path='/' element={<HomePage />}/>
            <Route path='/cadastrar' element={<CadastrarPage />}/>
            <Route path='/clientes' element={<UsuariosPage />}/>
            <Route path='*' element={<PaginaNaoEncontrada />}/>
          </Routes>
        </main>
        <Rodape />
      </BrowserRouter>
    </>
  )
}

export default App
