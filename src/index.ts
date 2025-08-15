// src/index.ts

// LEVELS SECTION
const LOG_LEVELS = {
  debug: 'debug',
  info: 'info',
  warn: 'warn',
  error: 'error',
  mute: 'mute',
} as const;

type LogLevel = keyof typeof LOG_LEVELS;

type MsgLevel = Exclude<LogLevel, typeof LOG_LEVELS.mute>;

const LOG_LEVEL_ORDER: Record<LogLevel, number> = {
  [LOG_LEVELS.debug]: 1,
  [LOG_LEVELS.info]: 2,
  [LOG_LEVELS.warn]: 3,
  [LOG_LEVELS.error]: 4,
  [LOG_LEVELS.mute]: 99,
};


// STYLE SECTION
const isBrowser = (): boolean => typeof window !== 'undefined';

const isDarkMode = (): boolean => isBrowser() && !!window.matchMedia?.('(prefers-color-scheme: dark)')?.matches;

/* VERSION WITHOUT BACKGROUND */
const getBrowserColors = (level: MsgLevel) => {
  const dark = isDarkMode();

  const colors = {
    [LOG_LEVELS.debug]: {
      light: { background: 'transparent', ccolor: '#1C6900' },
      dark:  { background: 'transparent', ccolor: '#3AD900' }
    },
    [LOG_LEVELS.info]: {
      light: { background: 'transparent', ccolor: '#12589E' },
      dark:  { background: 'transparent', ccolor: '#75BAFF' }
    },
    [LOG_LEVELS.warn]: {
      light: { background: 'transparent', ccolor: '#795B0D' },
      dark:  { background: 'transparent', ccolor: '#FFFF00' }
    },
    [LOG_LEVELS.error]: {
      light: { background: 'transparent', ccolor: '#B11C32' },
      dark:  { background: 'transparent', ccolor: '#FC8181' }
    }
  };
  
  const scheme = dark ? colors[level].dark : colors[level].light;
  return `background: ${scheme.background}; color: ${scheme.ccolor};`;
};

/* VERSION WITH BACKGROUND
const getBrowserColors = (level: MsgLevel) => {
  const dark = isDarkMode();
  
  const colors = {
    [LOG_LEVELS.debug]: {
      light: { background: '#ECECEC', ccolor: '#1C6900' },
      dark:  { background: '#374151', ccolor: '#3AD900' }
    },
    [LOG_LEVELS.info]: {
      light: { background: '#E9F4FB', ccolor: '#12589E' },
      dark:  { background: '#374151', ccolor: '#75BAFF' }
    },
    [LOG_LEVELS.warn]: {
      light: { background: '#FFFBD6', ccolor: '#795B0D' },
      dark:  { background: '#374151', ccolor: '#FFFF00' }
    },
    [LOG_LEVELS.error]: {
      light: { background: '#FDF2F5', ccolor: '#B11C32' },
      dark:  { background: '#374151', ccolor: '#FC8181' }
    }
  };
  
  const scheme = dark ? colors[level].dark : colors[level].light;
  return `background: ${scheme.background}; color: ${scheme.ccolor};`;
};
*/

type LogStyle = {
  iconBrowser: string; colorBrowser: string; // Browser styles
  iconConsole: string; colorConsole: string; // Console styles
};

const LOG_STYLE: Record<MsgLevel, LogStyle> = {
  [LOG_LEVELS.debug]: {
    iconBrowser: '⚙️',
    colorBrowser: getBrowserColors(LOG_LEVELS.debug),
    iconConsole: '⚙️ ',
    colorConsole: '\x1b[32m', // Green
  },
  [LOG_LEVELS.info]: {
    iconBrowser: 'ℹ️',
    colorBrowser: getBrowserColors(LOG_LEVELS.info),
    iconConsole: 'ℹ️ ',
    colorConsole: '\x1b[34m', // Blue
  },
  [LOG_LEVELS.warn]: {
    iconBrowser: '⚠️',
    colorBrowser: getBrowserColors(LOG_LEVELS.warn),
    iconConsole: '⚠️ ',
    colorConsole: '\x1b[33m', // Yellow
  },
  [LOG_LEVELS.error]: {
    iconBrowser: '❌',
    colorBrowser: getBrowserColors(LOG_LEVELS.error),
    iconConsole: '❌ ',
    colorConsole: '\x1b[31m', // Red
  },
};


// UTILS SECTION
function isProduction(): boolean {
  // Node.js check
  if (!isBrowser()) {
    return typeof process !== 'undefined' && process.env?.NODE_ENV === 'production';
  }

  // Browser/bundler check
  try {
    const importMeta = (import.meta as any);
    const env = importMeta?.env;
    if (env) {
      const env = importMeta.env;
      if (env.PROD === true ||
          env.MODE === 'production' ||
          env.NODE_ENV === 'production') {
        return true;
      }
    }

    const url = importMeta?.url;
    if (url) {
      if (url.includes('/assets/') ||
        url.match(/\/[^\/]+-[A-Za-z0-9]{8,}\.js$/) ||
        (url.match(/\.js$/) && !url.includes('?'))) {
        return true;
      }
    }

    return false;
  } catch (error) {
    return false;
  }

  return false;
}

// Default not allow mute level in production
let allowLogInProduction = false;
let currentLogLevel: LogLevel = isProduction() ? LOG_LEVELS.mute : LOG_LEVELS.debug;

/**
 * Allows logging in production mode
 * @param enable - Whether to allow logging in production
 */
function allowInProduction(enable: boolean) {
  if (!isProduction()) return

  if (allowLogInProduction === enable) return;
  
  allowLogInProduction = enable;
  currentLogLevel = enable ? LOG_LEVELS.debug : LOG_LEVELS.mute;
}

/**
 * Gets the current log level for filtering messages
 * @returns The current log level to get (debug, info, warn, error, mute)
 */
function getCurrentLevel(): LogLevel {
  return currentLogLevel;
}

/**
 * Sets the current log level for filtering messages
 * @param level - The log level to set (debug, info, warn, error, mute)
 */
function setCurrentLevel(level: LogLevel) {
  const currentLevel = getCurrentLevel();
  const isValidLevel = Object.values(LOG_LEVELS).includes(level);
  currentLogLevel = isProduction() && !allowLogInProduction ? LOG_LEVELS.mute : isValidLevel ? level : currentLevel;
}

function showLog(msgLevel: MsgLevel): boolean {
  return LOG_LEVEL_ORDER[msgLevel] >= LOG_LEVEL_ORDER[currentLogLevel];
}


// MESSAGE SECTION
const getTimestamp = (): string => new Date().toISOString()

const getCallerInfo = (): string => {
  const msgFallback = 'Caller unknown';

  if (isProduction() && isBrowser()) return '';

  try {
    const stack = new Error().stack;
    if (!stack) return msgFallback;

    const lines = stack.split('\n');
    
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i] || "";
      
      const isValidCaller = 
        // Node format
        line.includes('showCurrentLevel') || line.includes('at file') ||
        // Browser format
        (line.includes('@http') && !line.includes('logger-global'));
      
      if (isValidCaller) {
        return `${line.trim()} ~`;
      }
    }  
    return msgFallback;
  } catch {
    return msgFallback;
  }
};

const formatMessage = (level: MsgLevel, message: string): { text: string; style?: string } => {
  const icon = isBrowser() ? LOG_STYLE[level].iconBrowser : LOG_STYLE[level].iconConsole;
  const timestamp = `[${getTimestamp()}]`;
  const env = `[env: ${isProduction() ? 'prod' : 'dev'}]`;
  const levelInfo = `[showing level ≥ ${getCurrentLevel()}]`;
  const caller = getCallerInfo();
  const color = isBrowser() ? LOG_STYLE[level].colorBrowser : LOG_STYLE[level].colorConsole;
  const formatted = `${icon} [${level.toUpperCase()}] ${timestamp} ${env} ${levelInfo}\n${message}${caller ? `\n↳ ${caller}` : ''}\n`;

  if (isBrowser()) {
    return { text: `%c${formatted}`, style: color };
  } else {
    return { text: `${color}${formatted}\x1b[0m` };
  }
};

function log(level: MsgLevel, msg: string) {
  if (!showLog(level)) return;

  const { text, style } = formatMessage(level, msg);

  if (isBrowser()) {
    console.log(text, style);
  } else {
    console.log(text);
  }
}

/**
 * Universal logger for Browser and Node
 * Supports light/dark themes, production mode, and caller detection
 */

const logger = {
  /** Get current log level */
  getCurrentLevel,
  /** Set log level (debug, info, warn, error, mute) */  
  setCurrentLevel,
  /** Allow logging in production mode */  
  allowInProduction,
  [LOG_LEVELS.debug]: (msg: string) => log(LOG_LEVELS.debug, msg),
  [LOG_LEVELS.info]:  (msg: string) => log(LOG_LEVELS.info, msg),
  [LOG_LEVELS.warn]:  (msg: string) => log(LOG_LEVELS.warn, msg),
  [LOG_LEVELS.error]: (msg: string) => log(LOG_LEVELS.error, msg),
};

// Injection global
type LoggerType = typeof logger;

declare global {
  interface Window {
    logger: LoggerType;
  }
  var logger: LoggerType;
}

if (isBrowser()) {
  window.logger = logger;
} else {
  (globalThis as any).logger = logger;
}

export default logger;
