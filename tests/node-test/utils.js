import { showCurrentLevel2 } from './utils2.js'

function showCurrentLevel() {
  const level = logger.getCurrentLevel();
  logger.info(`Current log level: ${level} - utils.js (line 5)`);
  showCurrentLevel2(); // Call the function from utils2.js to confirm caller info
}

export { showCurrentLevel };
