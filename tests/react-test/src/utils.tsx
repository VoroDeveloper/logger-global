import { showCurrentLevel2 } from "./utils2";

export const showCurrentLevel = () => {
  const currentLevel = logger.getCurrentLevel();
  switch (currentLevel) {
    case 'debug':
      logger.debug(`Current log level: ${currentLevel}`);
      break;
    case 'info':
      logger.info(`Current log level: ${currentLevel}`);
      break;
    case 'warn':
      logger.warn(`Current log level: ${currentLevel}`);
      break;
    case 'error':
      logger.error(`Current log level: ${currentLevel}`);
      break;
    case 'mute':
      logger.error(`Current log level: ${currentLevel}`);
      break;
    default:
      console.log('Unknown log level:', currentLevel);
  }
  
  showCurrentLevel2(); // Call the function from utils2 to confirm caller info
}
