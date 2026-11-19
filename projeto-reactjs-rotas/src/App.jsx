import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cabecalho from './components/Cabecalho'
import Rodape from './components/Rodape'
import HomePage from './pages/HomePage'
import SobreNosPage from './pages/SobreNosPage'
import ServicoPage from './pages/ServicosPage'

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Cabecalho />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/servicos' element={<ServicoPage />} />
          <Route path='/sobre-nos' element={<SobreNosPage />} />
        </Routes>
        <Rodape />
      </div>
    </BrowserRouter>
  )
}

export default App
