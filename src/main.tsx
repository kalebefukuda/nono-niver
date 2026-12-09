import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fontes servidas pelo próprio site (nenhuma chamada ao Google ou a terceiros)
import '@fontsource/eb-garamond/latin-500.css'
import '@fontsource/eb-garamond/latin-500-italic.css'
import '@fontsource/eb-garamond/latin-600.css'
import '@fontsource/eb-garamond/latin-600-italic.css'
import '@fontsource/eb-garamond/latin-700.css'
import '@fontsource/pinyon-script/latin-400.css'

import './estilos.css'
import { App } from './App'

createRoot(document.getElementById('raiz')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
