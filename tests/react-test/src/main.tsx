import React from 'react'
import ReactDOM from 'react-dom/client'
import logger from 'logger-global'  // Importing logger-global
import App from './App.tsx'
import './index.css'

logger.setCurrentLevel('debug')  // It's no necessary because 'debug' is the level by default
logger.info('React app starting with logger-global! - main.ts (line 8)')


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
