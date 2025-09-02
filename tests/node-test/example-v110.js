import logger from 'logger-global';

const user = { id: 42, name: 'Ana', roles: ['admin', 'user'] };
const permissions = new Set(['read', 'write']);
const config = new Map([['theme', 'dark'], ['lang', 'en']]);
const Today = new Date();

logger.info('The user info is:', user);
logger.info('The permissions are:', permissions);
logger.info('The config is:', config);
logger.info('Today is:', Today.toLocaleString());
logger.info('ok',`logger-global is the best logger? ${1==1?'YES ;)':'NO :('}`);
