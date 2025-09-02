import { createApp } from 'vue'
import logger from 'logger-global'  // Importing logger-global globally
import App from './App.vue'

logger.setCurrentLevel('debug')  // It's no necessary because 'debug' is the level by default
logger.info('Vue 3 app starting with logger-global v1.1.0!')

createApp(App).mount('#app')
