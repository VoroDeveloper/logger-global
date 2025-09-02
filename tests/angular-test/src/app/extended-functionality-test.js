function extendedFunctionalityTest() {

console.log('=== Testing Extended Functionality v1.1.0 ===');

console.log('\n1. Primitives:');

console.log("\nString => logger.info('Hello World');");
logger.info('Hello World');

console.log("\nNumber => logger.info(42, 3.14);");
logger.info(42, 3.1416);

console.log("\nBoolean => logger.info(true, false);");
logger.info(true, false);

console.log("\nBigInt => logger.info(BigInt(123));");
logger.info(BigInt(123));

console.log("\nSymbol => logger.info(Symbol('test'), Symbol.for('global'));");
logger.info(Symbol('test'), Symbol.for('global'));


console.log('\n2. Specials cases:');

console.log("\nSpecial cases => logger.info(undefined,  null, Infinity, -Infinity, NaN);");
logger.info(undefined,  null, Infinity, -Infinity, NaN);


console.log('\n3. Functions:');

console.log("\nNamed Function => logger.info(function namedFunction() { return 'Return of a Named function normal'; });");
logger.info(function namedFunction() { return 'Return of a Named function normal'; });
console.log("\nNamed Function Output => logger.info(function namedFunction() { return 'Return of a Named function normal'; }());");
logger.info(function namedFunction() { return 'Return of a Named function normal'; }());

const arrowFunction = () => 'Return of an Arrow function';
console.log("\nArrow Function => logger.info(arrowFunction);");
logger.info(arrowFunction);
console.log("\nArrow Function Output => logger.info(arrowFunction());");
logger.info(arrowFunction());

console.log("\nAnonymous Function => logger.info(function() { return 'Return of an Anonymous function normal'; }); ");
logger.info(function() { return 'Return of an Anonymous function normal'; });
console.log("\nAnonymous Function Output => logger.info(function() { return 'Return of an Anonymous function normal'; }());");
logger.info(function() { return 'Return of an Anonymous function normal'; }());

console.log("\nNamed Async Function => logger.info(async function namedAsyncFunction() { return 'Return of a Named function async'; });");
logger.info(async function namedAsyncFunction() { return 'Return of a Named function async'; });
console.log("\nNamed Async Function Output => logger.info(async function namedAsyncFunction() { return 'Return of a Named function async'; }());");
logger.info(async function namedAsyncFunction() { return 'Return of a Named function async'; }());

const asyncArrowFunction = async () => 'Return of an Arrow function async';
console.log("\nAsync Arrow Function => logger.info(asyncArrowFunction);");
logger.info(asyncArrowFunction);
console.log("\nAsync Arrow Function Output => logger.info(asyncArrowFunction());");
logger.info(asyncArrowFunction());

console.log("\nAnonymous Async Function => logger.info(async function() { return 'Return of an Anonymous async anonymous'; });");
logger.info(async function() { return 'Return of an Anonymous async anonymous'; });
console.log("\nAnonymous Async Function Output => logger.info(async function() { return 'Return of an Anonymous async anonymous'; }());");
logger.info(async function() { return 'Return of an Anonymous async anonymous'; }());


console.log('\n4. Errors, dates, and regular expressions:');

console.log("\nError => logger.info(new Error('Test error'));");
logger.info(new Error('Test error'));

console.log("\nDate => logger.info(new Date());");
logger.info(new Date());

console.log("\nRegExp => logger.info(/test/i);");
logger.info(/test/i);


console.log('\n5. Maps, Sets, and WeakMaps:');

console.log("\nMap => logger.info(new Map([[1, 'one'], [2, 'two']]));");
logger.info(new Map([[1, 'one'], [2, 'two']]));

console.log("\nMap => logger.info(new Map([ ['string', 'value'], ['number', 42], ['object', { nested: true }] ]));");
logger.info(new Map([
  ['string', 'value'],
  ['number', 42],
  ['object', { nested: true }]
]));

console.log("\nSet => logger.info(new Set([1, 2, 3]));");
logger.info(new Set([1, 2, 3]));

console.log("\nSet => logger.info(new Set(['a', 42, { object: true }, null]));");
logger.info(new Set([
  'a', 
  42, 
  { object: true }, 
  null
]));

console.log("\nWeakMap => logger.info(new WeakMap([[{}, 'weakmap']]));");
logger.info(new WeakMap([[{}, 'weakmap']]));

console.log("\nWeakSet => logger.info(new WeakSet([{}]));");
logger.info(new WeakSet([{}]));


console.log('\n6. Objects and Arrays:');

console.log("\nSimple array => logger.info([1, 2, 3]);");
logger.info([1, 2, 3]);

console.log("\nMixed array => logger.info(['string', 42, true, null, { object: true }]);");
logger.info([
  'string', 
  42, 
  true, 
  null, 
  { object: true }
]);

console.log("\nNested array => logger.info([[1, 2], [3, 4], { nested: [5, 6] }]);");
logger.info([
  [1, 2], 
  [3, 4], 
  { nested: [5, 6] }
]);

console.log("\nDeep object => logger.debug({ a: { b: { c: { d: { e: 'center of the earth' } } } } });");
logger.info({ a: { b: { c: { d: { e: 'center of the earth' } } } } });


console.log('\n7. Circular References:');

const circularObject = { name: 'test' };
circularObject.self = circularObject;
console.log("\nCircular object => logger.info(circularObject);");
logger.info(circularObject);

const circularArray = [1, 2];
circularArray.push(circularArray);
console.log("\nCircular array => logger.info(circularArray);");
logger.info(circularArray);


console.log('\n8. Complex Objects:');

console.log("\nSimple object => logger.info({ key: 'value', number: 42 });");
logger.info({ key: 'value', number: 42 });

console.log("\nNested object => logger.info({ user: { id: 1, name: 'John' }, settings: { theme: 'dark', lang: 'en' }, data: [1, 2, { nested: true }] });");
logger.info(
{ user: { id: 1, name: 'John' },
  settings: { theme: 'dark', lang: 'en' },
  data: [1, 2, { nested: true }]
});


console.log('\n9. Intl Objects:');

console.log("\nDateTimeFormat => logger.info(new Intl.DateTimeFormat('es-ES'));");
logger.info(new Intl.DateTimeFormat('es-ES'));

console.log("\nNumberFormat => logger.info(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }));");
logger.info(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }));

console.log("\nCollator => logger.info(new Intl.Collator('es', { sensitivity: 'base' }));");
logger.info(new Intl.Collator('es', { sensitivity: 'base' }));

console.log("\nRelativeTimeFormat => logger.info(new Intl.RelativeTimeFormat('es', { numeric: 'auto' }));");
logger.info(new Intl.RelativeTimeFormat('es', { numeric: 'auto' }));

console.log("\nPluralRules => logger.info(new Intl.PluralRules('es'));");
logger.info(new Intl.PluralRules('es'));

// Intl.Locale is not supported in all environments
if (typeof Intl !== 'undefined' && typeof Intl.Locale === 'function') {
  console.log("\nLocale => logger.info(new Intl.Locale('es-ES'));");
  logger.info(new Intl.Locale('es-ES'));
} 


console.log('\n10. Binary Data Examples:');

console.log("\nArrayBuffer => logger.info(new ArrayBuffer(16));");
logger.info(new ArrayBuffer(16));

console.log("\nDataView => logger.info(new DataView(new ArrayBuffer(16)));");
logger.info(new DataView(new ArrayBuffer(16)));


console.log('\n11. Multiple Arguments:');

console.log("\nMixed args => logger.info('Status:', 200, { success: true }, ['data', 'items'], new Date(), () => 'callback');");
logger.info(
  'Status:', 200, 
  { success: true }, 
  ['data', 'items'], 
  new Date(), 
  () => 'callback'
);

console.log("\nComplex mix => logger.info('Processing user', { id: 1, name: 'Ana' }, 'with permissions', new Set(['read', 'write']), 'at', new Date(), 'using callback', async () => 'process');");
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


console.log('\n12. Edge Cases:');

console.log("\nEmpty object => logger.info({});");
logger.info({});

console.log("\nEmpty array => logger.info([]);");
logger.info([]);

console.log("\nEmpty Map => logger.info(new Map());");
logger.info(new Map());

console.log("\nEmpty Set => logger.info(new Set());");
logger.info(new Set());

console.log("\nEmpty WeakMap => logger.info(new WeakMap());");
logger.info(new WeakMap());

console.log("\nEmpty WeakSet => logger.info(new WeakSet());");
logger.info(new WeakSet());

}

export { extendedFunctionalityTest };
