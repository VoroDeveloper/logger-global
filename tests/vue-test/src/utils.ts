import { showCurrentLevel2 } from "./utils2";

export const showCurrentLevel = () => {
  const currentLevel = logger.getCurrentLevel();
  switch (currentLevel) {
    case 'debug':
      logger.debug(`Current log level: ${currentLevel} - utils.ts (line 7)`);
      break;
    case 'info':
      logger.info(`Current log level: ${currentLevel} - utils.ts (line 10)`);
      break;
    case 'warn':
      logger.warn(`Current log level: ${currentLevel} - utils.ts (line 13)`);
      break;
    case 'error':
      logger.error(`Current log level: ${currentLevel} - utils.ts (line 16)`);
      break;
    case 'mute':
      logger.error(`Current log level: ${currentLevel} - utils.ts (line 19)`);
      break;
    default:
      console.log('Unknown log level:', currentLevel);
  }
  
  showCurrentLevel2(); // Call the function from utils2 to confirm caller info
}
