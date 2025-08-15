import { createApp } from 'vue'
//import 'logger-global'  // Testing logger-global
import logger from 'logger-global'  // Importing logger-global
import App from './App.vue'

logger.setCurrentLevel('debug')  // It's no necessary because 'debug' is the level by default
logger.info('Vue 3 app starting with logger-global! - main.ts (line 7)')

createApp(App).mount('#app')
