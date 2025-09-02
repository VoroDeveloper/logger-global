/**
 * logger-global
 * @file src/index.ts
 * @description Universal logger for Browser and Node
 * @author VoroDeveloper <https://github.com/vorodeveloper>
 * @version 1.1.0
 * @date 2025-09
 * @license MIT
 */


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

const isDarkMode = (): boolean =>
  isBrowser() && !!window.matchMedia?.('(prefers-color-scheme: dark)')?.matches;

// VERSION WITHOUT BACKGROUND
const getBrowserColors = (level: MsgLevel) : string => {
  const dark = isDarkMode();

  const colors = {
    [LOG_LEVELS.debug]: {
      light: { background: 'transparent', ccolor: '#1C6900' },
      dark:  { background: 'transparent', ccolor: '#3AD900' },
    },
    [LOG_LEVELS.info]: {
      light: { background: 'transparent', ccolor: '#12589E' },
      dark:  { background: 'transparent', ccolor: '#75BAFF' },
    },
    [LOG_LEVELS.warn]: {
      light: { background: 'transparent', ccolor: '#795B0D' },
      dark:  { background: 'transparent', ccolor: '#FFFF00' },
    },
    [LOG_LEVELS.error]: {
      light: { background: 'transparent', ccolor: '#B11C32' },
      dark:  { background: 'transparent', ccolor: '#FC8181' },
    },
  };
  
  const scheme = dark ? colors[level].dark : colors[level].light;
  return `background: ${scheme.background}; color: ${scheme.ccolor};`;
};

// VERSION WITH BACKGROUND
/*
const getBrowserColors = (level: MsgLevel) : string => {
  const dark = isDarkMode();

  const colors = {
    [LOG_LEVELS.debug]: {
      light: { background: '#ECECEC', ccolor: '#1C6900' },
      dark:  { background: '#374151', ccolor: '#3AD900' },
    },
    [LOG_LEVELS.info]: {
      light: { background: '#E9F4FB', ccolor: '#12589E' },
      dark:  { background: '#374151', ccolor: '#75BAFF' },
    },
    [LOG_LEVELS.warn]: {
      light: { background: '#FFFBD6', ccolor: '#795B0D' },
      dark:  { background: '#374151', ccolor: '#FFFF00' },
    },
    [LOG_LEVELS.error]: {
      light: { background: '#FDF2F5', ccolor: '#B11C32' },
      dark:  { background: '#374151', ccolor: '#FC8181' },
    },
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
  // Node check
  if (!isBrowser()) {
    return typeof process !== 'undefined' && process.env?.NODE_ENV === 'production';
  }

  // Browser/bundler check
  try {
    const importMeta = (import.meta as any);
    const env = importMeta?.env;
    if (env) {
      if (
        env.PROD === true ||
        env.MODE === 'production' ||
        env.NODE_ENV === 'production'
      ) {
        return true;
      }
    }

    const url = importMeta?.url;
    if (url) {
      if (
        url.includes('/assets/') ||
        url.match(/\/[^\/]+-[A-Za-z0-9]{8,}\.js$/) ||
        (url.match(/\.js$/) && !url.includes('?'))
      ) {
        return true;
      }
    }

    return false;
  } catch {
    return false;
  }
};

// In production, logging is disabled by default, and the log level is silenced.
let allowLogInProduction = false;
let currentLogLevel: LogLevel = isProduction() ? LOG_LEVELS.mute : LOG_LEVELS.debug;

/**
 * Allows logging in production mode
 * @param enable - Whether to allow logging in production
 */
function allowInProduction(enable: boolean) {
  if (!isProduction()) return;

  if (allowLogInProduction === enable) return;
  
  allowLogInProduction = enable;
  currentLogLevel = enable ? LOG_LEVELS.debug : LOG_LEVELS.mute;
};

/**
 * Gets the current log level for filtering messages
 * @returns The current log level to get (debug, info, warn, error, mute)
 */
function getCurrentLevel(): LogLevel {
  return currentLogLevel;
};

/**
 * Sets the current log level for filtering messages
 * @param level - The log level to set (debug, info, warn, error, mute)
 */
function setCurrentLevel(level: LogLevel) {
  const currentLevel = getCurrentLevel();
  const isValidLevel = Object.values(LOG_LEVELS).includes(level);
  currentLogLevel =
    isProduction() && !allowLogInProduction
      ? LOG_LEVELS.mute
      : isValidLevel
      ? level
      : currentLevel;
};

function showLog(msgLevel: MsgLevel): boolean {
  return LOG_LEVEL_ORDER[msgLevel] >= LOG_LEVEL_ORDER[currentLogLevel];
};


// MESSAGE SECTION
const getTimestamp = (): string => new Date().toISOString();


const getCallerInfo = (): string => {
  const msgFallback = 'Caller unknown';

  if (isProduction() && isBrowser()) return '';

  try {
    const stack = new Error().stack;
    if (!stack) return msgFallback;

    const lines = stack.split('\n');
    
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i] || '';
      
      const isValidCaller = 
        // Node format
        line.includes('showCurrentLevel') ||
        (line.includes('at file') && !line.includes('node:internal')) ||
        // Browser format
        (line.includes('@http') && !line.includes('logger-global'));
      
      if (isValidCaller) return `${line.trim()} ~`;
    }

    // Find the first line that is not from the logger and contains caller information
    const callerLine = lines.find(
      (line) => 
        line.trim() && 
        !line.includes('logger') && 
        !line.includes('node:internal') && 
        (line.includes('at ') || line.includes('@http')) 
    )

    return callerLine ? `${callerLine.trim()} ~` : msgFallback;
  } catch {
    return msgFallback;
  }
};

function loggerStringifyObject(obj: unknown): string {
  const seen = new WeakSet();
  return JSON.stringify(
    obj, 
    function (key, value) {
      if (typeof value === 'object' && value !== null) {
        if (seen.has(value)) return '[Circular]';
        seen.add(value);
      }
      return value;
    }, 
    2
  )
};

function loggerStringify(arg: unknown): string {
  // Primitives
  if (typeof arg === 'string') return arg;
  if (typeof arg === 'number') return String(arg);
  if (typeof arg === 'boolean') return String(arg);
  if (typeof arg === 'bigint') return arg.toString() + 'n';
  if (typeof arg === 'symbol') return arg.toString();

  // Specials
  if (typeof arg === 'undefined') return 'undefined';
  if (arg === null) return 'null';
  if (arg === Infinity) return 'Infinity';
  if (Number.isNaN(arg)) return 'NaN';

  // Functions
  if (typeof arg === 'function') {
    const fnStr = arg.toString().trim();
    const isAsync =
      arg.constructor.name === 'AsyncFunction' ||
      fnStr.startsWith('async') ||
      ((fnStr.includes('_async(') ||
        fnStr.includes('_awaiter(') ||
        fnStr.includes('regeneratorRuntime')) && fnStr.includes('function*'));
    const type = isAsync ? 'AsyncFunction' : 'Function';
    const name = arg.name ? `: ${arg.name}` : ' (anonymous)';
    return `[${type}${name}]`;
  }

  // Promises
  if (
    typeof arg === 'object' && 
    arg !== null && 
    'then' in arg && 
    typeof (arg as any).then === 'function'
  ) {
    return `Promise { <pending> }`;
  }

  // Errors
  if (arg instanceof Error) {
    const nameMsg = `${arg.name}: ${arg.message}`;
    if (arg.stack) {
      if (!isBrowser()) {
        return arg.stack; // Node.js the stack already includes the message
      }
      return `${nameMsg}\n${arg.stack}`;
    }
    return nameMsg;
  }  

  // Dates and RegExps
  if (arg instanceof Date) return arg.toISOString();
  if (arg instanceof RegExp) return arg.toString();

  // WeakMap y WeakSet
  if (arg instanceof WeakMap) return '<WeakMap>';
  if (arg instanceof WeakSet) return '<WeakSet>';

  // Maps and Sets
  if (arg instanceof Map) {
    try {
      return `Map(${arg.size}) ${loggerStringifyObject(Object.fromEntries(arg))}`;
    } catch {
      return '[Map: Unserializable]';
    }
  }

  if (arg instanceof Set) {
    try {
      return `Set(${arg.size}) ${loggerStringifyObject(Array.from(arg))}`;
    } catch {
      return '[Set: Unserializable]';
    }
  }

  // Arrays
  if (Array.isArray(arg)) return `Array(${arg.length}) ${loggerStringifyObject(arg)}`;

  // DOM/Web APIs
  if (isBrowser()) {
    if (arg instanceof HTMLElement) return `<HTMLElement: ${arg.tagName.toLowerCase()}>`;
    if (arg instanceof Node) return `<Node: ${arg.nodeName.toLowerCase()}>`;
    if (arg instanceof Document) return '<Document>';
    if (arg instanceof Window) return '<Window>';
    if (arg instanceof File) return `<File: ${arg.name} (${arg.size} bytes)>`;
    if (arg instanceof Blob) return `<Blob: ${arg.type} (${arg.size} bytes)>`;

    if (arg instanceof Event) return `<Event: ${arg.type}>`;
    if (arg instanceof MouseEvent) 
      return `<MouseEvent: ${arg.type} at (${arg.clientX}, ${arg.clientY})>`;
    if (arg instanceof KeyboardEvent) 
      return `<KeyboardEvent: ${arg.type} key="${arg.key}" code="${arg.code}">`;
    if (typeof TouchEvent !== 'undefined' && arg instanceof TouchEvent) 
      return `<TouchEvent: ${arg.type} with ${arg.touches.length} touches>`;
  }

  // Node APIs
  if (!isBrowser()) {
    if (typeof Buffer !== 'undefined' && arg instanceof Buffer) 
      return `<Buffer: ${arg.length} bytes>`;
  }

  if (arg instanceof ArrayBuffer) return `<ArrayBuffer: ${arg.byteLength} bytes>`;
  if (arg instanceof DataView) return `<DataView: ${arg.byteLength} bytes>`;

  // Intl Objects
  const intlTypes = [
    Intl.DateTimeFormat,
    Intl.NumberFormat,
    Intl.Collator,
    Intl.RelativeTimeFormat,
    Intl.PluralRules,
    Intl.DisplayNames,
    Intl.Locale,
  ]
  for (const Type of intlTypes) {
    if (arg instanceof Type) {
      const locale = 
        arg instanceof Intl.Locale ? arg.toString() : arg.resolvedOptions().locale;
      return `<Intl.${Type.name}: ${locale}>`;
    }
  }

  // Fallback for objects
  if (typeof arg === 'object' && arg !== null) {
    try {
      const str = loggerStringifyObject(arg);
      if (str === '{}') return 'Object {}';
      // Custom class instance
      const ctor = (arg as any).constructor?.name;
      if (ctor && ctor !== 'Object') {
        return `${ctor} ${str}`;
      }
      return `Object ${str}`;
    } catch {
      return '[Object: Unserializable]';
    }
  }

  // Fallback final
  return String(arg);
};

function formatMessage(level: MsgLevel, args: unknown[]): { text: string; style?: string } {
  const icon = isBrowser() ? LOG_STYLE[level].iconBrowser : LOG_STYLE[level].iconConsole;
  const timestamp = `[${getTimestamp()}]`;
  const env = `[env: ${isProduction() ? 'prod' : 'dev'}]`;
  const levelInfo = `[showing level ≥ ${getCurrentLevel()}]`;
  const caller = getCallerInfo();
  const color = isBrowser() ? LOG_STYLE[level].colorBrowser : LOG_STYLE[level].colorConsole;

  const message = args.map(loggerStringify).join('\n').replace(/\n+$/, '');

  const fullText = `${icon} [${level.toUpperCase()}] ${timestamp} ${env} ${levelInfo}\n${message}${caller ? `\n↳ ${caller}` : '\n'}`;

  return isBrowser()
    ? { text: `%c${fullText}`, style: color }
    : { text: `${color}${fullText}\x1b[0m` };
};

function log(level: MsgLevel, ...args: unknown[]) {
  if (!showLog(level)) return;

  const { text, style } = formatMessage(level, args);

  if (isBrowser()) {
    console.log(text, style);
  } else {
    console.log(text,'\n');
  }
};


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
  /** Log methods for each level */
  [LOG_LEVELS.debug]: (...args: unknown[]) => log(LOG_LEVELS.debug, ...args),
  [LOG_LEVELS.info]:  (...args: unknown[]) => log(LOG_LEVELS.info, ...args),
  [LOG_LEVELS.warn]:  (...args: unknown[]) => log(LOG_LEVELS.warn, ...args),
  [LOG_LEVELS.error]: (...args: unknown[]) => log(LOG_LEVELS.error, ...args),
};

// Injection global
type LoggerType = typeof logger;

declare global {
  interface Window { 
    logger: LoggerType;
  }
  var logger: LoggerType;
};

if (isBrowser()) {
  window.logger = logger;
} else {
  (globalThis as any).logger = logger;
};

export default logger;
