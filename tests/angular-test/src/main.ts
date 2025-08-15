import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import logger from 'logger-global'  // Importing logger-global


logger.setCurrentLevel('debug')  // It's no necessary because 'debug' is the level by default
logger.info('Angular app starting with logger-global! - main.ts (line 8)')


bootstrapApplication(App, appConfig)
  .catch((err) => {
    logger.error(`Angular bootstrap error: ${err}`);
    console.error(err);
  });
  