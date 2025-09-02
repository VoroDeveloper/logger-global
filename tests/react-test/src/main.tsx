import ReactDOM from 'react-dom/client'
import logger from 'logger-global'  // Importing logger-global globally
import App from './App.tsx'
import './index.css'

logger.setCurrentLevel('debug')  // It's no necessary because 'debug' is the level by default
logger.info('React app starting with logger-global v1.1.0!')


ReactDOM.createRoot(document.getElementById('root')!).render(
    <App />
);
