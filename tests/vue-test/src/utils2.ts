
export const showCurrentLevel2 = () => {
  const currentLevel = logger.getCurrentLevel();
  switch (currentLevel) {
    case 'debug':
      logger.debug(`Same information from other module to check caller info: Current log level: ${currentLevel}`);
      break;
    case 'info':
      logger.info(`Same information from other module to check caller info: Current log level: ${currentLevel}`);
      break;
    case 'warn':
      logger.warn(`Same information from other module to check caller info: Current log level: ${currentLevel}`);
      break;
    case 'error':
      logger.error(`Same information from other module to check caller info: Current log level: ${currentLevel}`);
      break;
    case 'mute':
      logger.error(`Same information from other module to check caller info: Current log level: ${currentLevel}`);
      break;
    default:
      console.log('Unknown log level2:', currentLevel);
  }
}
