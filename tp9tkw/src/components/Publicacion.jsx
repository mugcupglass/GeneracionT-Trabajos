import { useState } from 'react'
import './Publicacion.css'
import postImage from '../assets/post-image.webp'

function Publicacion() {
  // Estados para las reacciones
  const [meGusta, setMeGusta] = useState(0)
  const [meDivierte, setMeDivierte] = useState(0)
  const [meSorprende, setMeSorprende] = useState(0)
  
  // Estados para comentarios
  const [comentario, setComentario] = useState('')
  const [comentarios, setComentarios] = useState([])
  const [error, setError] = useState('')
  
  // Estados para animaciones (bonus)
  const [animando, setAnimando] = useState({
    meGusta: false,
    meDivierte: false,
    meSorprende: false
  })

  // Función para manejar reacciones con animación
  const manejarReaccion = (tipo) => {
    switch(tipo) {
      case 'meGusta':
        setMeGusta(meGusta + 1)
        setAnimando({...animando, meGusta: true})
        setTimeout(() => setAnimando({...animando, meGusta: false}), 300)
        break
      case 'meDivierte':
        setMeDivierte(meDivierte + 1)
        setAnimando({...animando, meDivierte: true})
        setTimeout(() => setAnimando({...animando, meDivierte: false}), 300)
        break
      case 'meSorprende':
        setMeSorprende(meSorprende + 1)
        setAnimando({...animando, meSorprende: true})
        setTimeout(() => setAnimando({...animando, meSorprende: false}), 300)
        break
    }
  }

  // Función para manejar el comentario
  const manejarComentario = (e) => {
    const valor = e.target.value
    if (valor.length <= 40) {
      setComentario(valor)
      setError('')
    } else {
      setError('El comentario no puede superar los 40 caracteres')
    }
  }

  // Función para agregar comentario
  const agregarComentario = () => {
    if (comentario.trim() === '') {
      setError('El comentario no puede estar vacío')
      return
    }
    
    if (comentario.length > 40) {
      setError('El comentario no puede superar los 40 caracteres')
      return
    }

    setComentarios([...comentarios, comentario])
    setComentario('')
    setError('')
  }

  // Función para manejar Enter en el input
  const manejarEnter = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      agregarComentario()
    }
  }

  return (
    <div className="publicacion">
      <div className="publicacion-imagen">
        <img 
          src={postImage} 
          alt="Post en Reactbook" 
        />
      </div>
      
      <div className="publicacion-texto">
        <p>¡Mi primer post en Reactbook! 🎉</p>
      </div>

      <div className="reacciones">
        <button 
          className={`reaccion-btn ${animando.meGusta ? 'animar' : ''}`}
          onClick={() => manejarReaccion('meGusta')}
          aria-label="Me gusta"
        >
          <span className="emoji">❤️</span>
          <span className="contador">{meGusta}</span>
          <span className="texto">Me gusta</span>
        </button>

        <button 
          className={`reaccion-btn ${animando.meDivierte ? 'animar' : ''}`}
          onClick={() => manejarReaccion('meDivierte')}
          aria-label="Me divierte"
        >
          <span className="emoji">😂</span>
          <span className="contador">{meDivierte}</span>
          <span className="texto">Me divierte</span>
        </button>

        <button 
          className={`reaccion-btn ${animando.meSorprende ? 'animar' : ''}`}
          onClick={() => manejarReaccion('meSorprende')}
          aria-label="Me sorprende"
        >
          <span className="emoji">😲</span>
          <span className="contador">{meSorprende}</span>
          <span className="texto">Me sorprende</span>
        </button>
      </div>

      <div className="comentarios-seccion">
        <div className="comentario-form">
          <input
            type="text"
            placeholder="Escribe un comentario (máx. 40 caracteres)..."
            value={comentario}
            onChange={manejarComentario}
            onKeyDown={manejarEnter}
            maxLength={41}
            className={error ? 'error' : ''}
          />
          <button onClick={agregarComentario} className="btn-comentar">
            Comentar
          </button>
        </div>
        
        {error && <p className="error-mensaje">{error}</p>}
        {comentario.length > 0 && (
          <p className="contador-caracteres">{comentario.length}/40</p>
        )}

        {comentarios.length > 0 && (
          <div className="lista-comentarios">
            <h3>Comentarios ({comentarios.length}):</h3>
            {comentarios.map((coment, index) => (
              <div key={index} className="comentario-item">
                <p>{coment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Publicacion

