import Publicacion from './components/Publicacion'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 Reactbook</h1>
        <p>La red social del futuro</p>
      </header>
      <main className="app-main">
        <Publicacion />
      </main>
    </div>
  )
}

export default App

