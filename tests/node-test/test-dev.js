import logger from 'logger-global';

console.log('\nTesting logger-global v1.1.0 - Development Mode (NODE_ENV=development)');
console.log('Environment:', process.env.NODE_ENV);

// Test 1: Basic Functionality
console.log('\n=== Basic Functionality === (By default Level Debug)\n');
logger.debug('Debug message from Node.js');
logger.info('Info message from Node.js');
logger.warn('Warning message from Node.js');
logger.error('Error message from Node.js');

// Test 2: API methods
console.log('\n=== API Methods === (Output should show debug)')
console.log('Calling logger.getCurrentLevel()')
console.log('Initial level:', logger.getCurrentLevel())

console.log('\n\n=== API Methods & Caller Information ===\n')

// Test 3: Set level warn
console.log('\n=== Level Changed to warn ===')
console.log("Calling logger.setCurrentLevel('warn')\n")
logger.setCurrentLevel('warn')
logger.debug('Should NOT show')
logger.info('Should NOT show')
logger.warn('Should SHOW - Warning - Should NOT show debug and info log')
logger.error('Should SHOW - Error - Should NOT show debug and info log')

// Test 4:  Set level mute
console.log('\n=== Level Changed to mute ===')
console.log("Calling logger.setCurrentLevel('mute')\n")
logger.setCurrentLevel('mute')
logger.debug('Should NOT show')
logger.info('Should NOT show')
logger.warn('Should NOT SHOW')
logger.error('Should NOT SHOW')
console.log('Testing all log levels - should be muted')


// Test 5: Restore level
console.log('\n\n=== Restore ===')
console.log("Calling logger.setCurrentLevel('debug')\n")
logger.setCurrentLevel('debug')
logger.debug('All tests completed successfully!')
logger.info('All tests completed successfully!')
logger.warn('All tests completed successfully!')
logger.error('All tests completed successfully!')

console.log('\n========================================\n');


// Test 6: Advanced Functionality

console.log('=== Advanced Functionality ===');

console.log('\n1. Primitives:\n');

console.log("String => logger.info('Hello World');");
logger.info('Hello World');

console.log("Number => logger.info(42, 3.14);");
logger.info(42, 3.1416);

console.log("Boolean => logger.info(true, false);");
logger.info(true, false);

console.log("BigInt => logger.info(BigInt(123));");
logger.info(BigInt(123));

console.log("Symbol => logger.info(Symbol('test'), Symbol.for('global'));");
logger.info(Symbol('test'), Symbol.for('global'));


console.log('\n2. Specials cases:\n');

console.log("Special cases => logger.info(undefined,  null, Infinity, -Infinity, NaN);");
logger.info(undefined,  null, Infinity, -Infinity, NaN);


console.log('\n3. Functions:\n');

console.log("Named Function => logger.info(function namedFunction() { return 'Return of a Named function normal'; });");
logger.info(function namedFunction() { return 'Return of a Named function normal'; });
console.log("Named Function Output => logger.info(function namedFunction() { return 'Return of a Named function normal'; }());");
logger.info(function namedFunction() { return 'Return of a Named function normal'; }());

const arrowFunction = () => 'Return of an Arrow function';
console.log("Arrow Function => logger.info(arrowFunction);");
logger.info(arrowFunction);
console.log("Arrow Function Output => logger.info(arrowFunction());");
logger.info(arrowFunction());

console.log("Anonymous Function => logger.info(function() { return 'Return of an Anonymous function normal'; });");
logger.info(function() { return 'Return of an Anonymous function normal'; });
console.log("Anonymous Function Output => logger.info(function() { return 'Return of an Anonymous function normal'; }());");
logger.info(function() { return 'Return of an Anonymous function normal'; }());

console.log("Named Async Function => logger.info(async function namedAsyncFunction() { return 'Return of a Named function async'; });");
logger.info(async function namedAsyncFunction() { return 'Return of a Named function async'; });
console.log("Named Async Function Output => logger.info(async function namedAsyncFunction() { return 'Return of a Named function async'; }());");
logger.info(async function namedAsyncFunction() { return 'Return of a Named function async'; }());

const asyncArrowFunction = async () => 'Return of an Arrow function async';
console.log("Async Arrow Function => logger.info(asyncArrowFunction);");
logger.info(asyncArrowFunction);
console.log("Async Arrow Function Output => logger.info(asyncArrowFunction());");
logger.info(asyncArrowFunction());

console.log("Anonymous Async Function => logger.info(async function() { return 'Return of an Anonymous async anonymous'; });");
logger.info(async function() { return 'Return of an Anonymous async anonymous'; });
console.log("Anonymous Async Function Output => logger.info(async function() { return 'Return of an Anonymous async anonymous'; }());");
logger.info(async function() { return 'Return of an Anonymous async anonymous'; }());


console.log('\n4. Errors, dates, and regular expressions:\n');

console.log("Error => logger.info(new Error('Test error'));");
logger.info(new Error('Test error'));

console.log("Date => logger.info(new Date());");
logger.info(new Date());

console.log("RegExp => logger.info(/test/i);");
logger.info(/test/i);


console.log('\n5. Maps, Sets, and WeakMaps:\n');

console.log("Map => logger.info(new Map([[1, 'one'], [2, 'two']]));");
logger.info(new Map([[1, 'one'], [2, 'two']]));

console.log("Map => logger.info(new Map([ ['string', 'value'], ['number', 42], ['object', { nested: true }] ]));");
logger.info(new Map([
  ['string', 'value'],
  ['number', 42],
  ['object', { nested: true }]
]));

console.log("Set => logger.info(new Set([1, 2, 3]));");
logger.info(new Set([1, 2, 3]));

console.log("Set => logger.info(new Set(['a', 42, { object: true }, null]));");
logger.info(new Set([
  'a', 
  42, 
  { object: true }, 
  null
]));

console.log("WeakMap => logger.info(new WeakMap([[{}, 'weakmap']]));");
logger.info(new WeakMap([[{}, 'weakmap']]));

console.log("WeakSet => logger.info(new WeakSet([{}]));");
logger.info(new WeakSet([{}]));


console.log('\n6. Objects and Arrays:\n');

console.log("Simple array => logger.info([1, 2, 3]);");
logger.info([1, 2, 3]);

console.log("Mixed array => logger.info(['string', 42, true, null, { object: true }]);");
logger.info([
  'string', 
  42, 
  true, 
  null, 
  { object: true }
]);

console.log("Nested array => logger.info([[1, 2], [3, 4], { nested: [5, 6] }]);");
logger.info([
  [1, 2], 
  [3, 4], 
  { nested: [5, 6] }
]);

console.log("Deep object => logger.debug({ a: { b: { c: { d: { e: 'center of the earth' } } } } });");
logger.info({ a: { b: { c: { d: { e: 'center of the earth' } } } } });


console.log('\n7. Circular References:\n');

const circularObject = { name: 'test' };
circularObject.self = circularObject;
console.log("Circular object => logger.info(circularObject);");
logger.info(circularObject);

const circularArray = [1, 2];
circularArray.push(circularArray);
console.log("Circular array => logger.info(circularArray);");
logger.info(circularArray);


console.log('\n8. Complex Objects:\n');

console.log("Simple object => logger.info({ key: 'value', number: 42 });");
logger.info({ key: 'value', number: 42 });

console.log("Nested object => logger.info({ user: { id: 1, name: 'John' }, settings: { theme: 'dark', lang: 'en' }, data: [1, 2, { nested: true }] });");
logger.info(
{ user: { id: 1, name: 'John' },
  settings: { theme: 'dark', lang: 'en' },
  data: [1, 2, { nested: true }]
});


console.log('\n9. Intl Objects:\n');

console.log("DateTimeFormat => logger.info(new Intl.DateTimeFormat('es-ES'));");
logger.info(new Intl.DateTimeFormat('es-ES'));

console.log("NumberFormat => logger.info(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }));");
logger.info(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }));

console.log("Collator => logger.info(new Intl.Collator('es', { sensitivity: 'base' }));");
logger.info(new Intl.Collator('es', { sensitivity: 'base' }));

console.log("RelativeTimeFormat => logger.info(new Intl.RelativeTimeFormat('es', { numeric: 'auto' }));");
logger.info(new Intl.RelativeTimeFormat('es', { numeric: 'auto' }));

console.log("PluralRules => logger.info(new Intl.PluralRules('es'));");
logger.info(new Intl.PluralRules('es'));

// Intl.Locale is not supported in all environments
if (typeof Intl !== 'undefined' && typeof Intl.Locale === 'function') {
  console.log("Locale => logger.info(new Intl.Locale('es-ES'));");
  logger.info(new Intl.Locale('es-ES'));
} 


console.log('\n10. Binary Data Examples:\n');

// Only in Node.js
if (typeof Buffer !== 'undefined') {
  const buffer = Buffer.from('Hello World', 'utf8');
  console.log("Buffer => logger.info(buffer);");
  logger.info(buffer);
}

console.log("ArrayBuffer => logger.info(new ArrayBuffer(16));");
logger.info(new ArrayBuffer(16));

console.log("DataView => logger.info(new DataView(new ArrayBuffer(16)));");
logger.info(new DataView(new ArrayBuffer(16)));


console.log('\n11. Multiple Arguments:\n');

console.log("Mixed args => logger.info('Status:', 200, { success: true }, ['data', 'items'], new Date(), () => 'callback');");
logger.info(
  'Status:', 200, 
  { success: true }, 
  ['data', 'items'], 
  new Date(), 
  () => 'callback'
);

console.log("Complex mix => logger.info('Processing user', { id: 1, name: 'Ana' }, 'with permissions', new Set(['read', 'write']), 'at', new Date(), 'using callback', async () => 'process');");
logger.info(
  'Processing user',
  { id: 1, name: 'Ana' },
  'with permissions',
  new Set(['read', 'write']),
  'at',
  new Date(),
  'using callback',
  async () => 'process'
);


console.log('\n12. Edge Cases:\n');

console.log("Empty object => logger.info({});");
logger.info({});

console.log("Empty array => logger.info([]);");
logger.info([]);

console.log("Empty Map => logger.info(new Map());");
logger.info(new Map());

console.log("Empty Set => logger.info(new Set());");
logger.info(new Set());

console.log("Empty WeakMap => logger.info(new WeakMap());");
logger.info(new WeakMap());

console.log("Empty WeakSet => logger.info(new WeakSet());");
logger.info(new WeakSet());


console.log('\nNode.js Development Mode testing completed!')
console.log('\n========================================\n')
