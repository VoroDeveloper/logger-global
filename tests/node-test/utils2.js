function showCurrentLevel2() {
  const level = logger.getCurrentLevel();
  logger.info(`Current log level2: ${level} - utils2.js (line 3)`);
}

export { showCurrentLevel2 };
