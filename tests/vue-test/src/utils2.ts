
export const showCurrentLevel2 = () => {
  const currentLevel = logger.getCurrentLevel();
  switch (currentLevel) {
    case 'debug':
      logger.debug(`Same information from other module: Current log level: ${currentLevel} - utils2.ts (line 6)`);
      break;
    case 'info':
      logger.info(`Same information from other module: Current log level: ${currentLevel} - utils2.ts (line 9)`);
      break;
    case 'warn':
      logger.warn(`Same information from other module: Current log level: ${currentLevel} - utils2.ts (line 12)`);
      break;
    case 'error':
      logger.error(`Same information from other module: Current log level: ${currentLevel} - utils2.ts (line 15)`);
      break;
    case 'mute':
      logger.error(`Same information from other module: Current log level: ${currentLevel} - utils2.ts (line 18)`);
      break;
    default:
      console.log('Unknown log level2:', currentLevel);
  }
}
