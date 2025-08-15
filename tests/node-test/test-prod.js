import 'logger-global'

console.log('Testing Production Mode (NODE_ENV=production)')
console.log('Environment:', process.env.NODE_ENV)
console.log('Expected: All logs should be muted automatically\n')

// Test 1: Auto-mute Test in production
console.log('=== Auto-mute Test in production mode (should be silent) ===')
logger.debug('Should NOT appear - auto-muted - test-prod.js (line 9)')
logger.info('Should NOT appear - auto-muted - test-prod.js (line 10)')
logger.warn('Should NOT appear - auto-muted - test-prod.js (line 11)')
logger.error('Should NOT appear - auto-muted - test-prod.js (line 12)')
console.log('Testing all log levels - should NOT appear')

// Test 2: Enable production logging
console.log('\n=== Enable production logging ===')
console.log('Calling logger.allowInProduction(true) === (By default set Level Debug)')
logger.allowInProduction(true)
logger.debug('Debug Production message - test-prod.js (line 19)')
logger.info('Info Production message - test-prod.js (line 20)') 
logger.warn('Warning Production message - test-prod.js (line 21)')
logger.error('Error Production message - test-prod.js (line 22)')

// Test 3: Set level warn
console.log('\n=== Level Changed to warn ===')
console.log("Calling logger.setCurrentLevel('warn')")
logger.setCurrentLevel('warn')
logger.debug('Should NOT show - Below error level - test-prod.js (line 28)')
logger.info('Should NOT show - Below error level - test-prod.js (line 29)')
logger.warn('Should SHOW - Warning - Should NOT show debug and info log - test-prod.js (line 30)')
logger.error('Should SHOW - Error - Should NOT show debug and info log - test-prod.js (line 31)')

// Test 4:  Set level mute
console.log('\n=== Level Changed to mute ===')
console.log("Calling logger.setCurrentLevel('mute')")
logger.setCurrentLevel('mute')
logger.debug('Should NOT show - test-prod.js (line 37)')
logger.info('Should NOT show - test-prod.js (line 38)')
logger.warn('Should NOT show - test-prod.js (line 39)')
logger.error('Should NOT SHOW - test-prod.js (line 40)')
console.log('Testing all log levels - should be muted')


// Test 5: Restore level
console.log('\n=== Restore ===')
console.log("Calling logger.setCurrentLevel('debug')")
logger.setCurrentLevel('debug')
logger.debug('All tests completed successfully! - test-prod.js (line 48)')
logger.info('All tests completed successfully! - test-prod.js (line 49)')
logger.warn('All tests completed successfully! - test-prod.js (line 50)')
logger.error('All tests completed successfully! - test-prod.js (line 51)')

console.log('\nNode Production Mode testing completed!')
console.log('\n=======================================\n')