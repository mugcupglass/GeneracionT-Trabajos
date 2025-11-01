import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './style.css'

function mount() {
  const container = document.getElementById('app')
  if (!container) {
    console.error('Elemento #app no encontrado')
    return
  }
  const root = createRoot(container)
  root.render(<React.StrictMode><App /></React.StrictMode>)
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', mount)
} else {
  mount()
}



