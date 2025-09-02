import 'logger-global'

console.log('\nTesting logger-global v1.1.0 - Production Mode (NODE_ENV=production)')
console.log('Environment:', process.env.NODE_ENV)
console.log('Expected: All logs should be muted automatically\n')

// Test 1: Auto-mute Test in production
console.log('\n=== Auto-mute Test in production mode (should be silent) ===\n')
logger.debug('Should NOT appear - auto-muted')
logger.info('Should NOT appear - auto-muted')
logger.warn('Should NOT appear - auto-muted')
logger.error('Should NOT appear - auto-muted')
console.log('Testing all log levels - should NOT appear')

// Test 2: Enable production logging
console.log('\n=== Enable production logging ===')
console.log('Calling logger.allowInProduction(true) === (By default set Level Debug)\n')
logger.allowInProduction(true)
logger.debug('Debug Production message')
logger.info('Info Production message')
logger.warn('Warning Production message')
logger.error('Error Production message')

// Test 3: Set level warn
console.log('\n=== Level Changed to warn ===')
console.log("Calling logger.setCurrentLevel('warn')\n")
logger.setCurrentLevel('warn')
logger.debug('Should NOT show - Below error level')
logger.info('Should NOT show - Below error level')
logger.warn('Should SHOW - Warning - Should NOT show debug and info log')
logger.error('Should SHOW - Error - Should NOT show debug and info log')

// Test 4:  Set level mute
console.log('\n=== Level Changed to mute ===')
console.log("Calling logger.setCurrentLevel('mute')\n")
logger.setCurrentLevel('mute')
logger.debug('Should NOT show')
logger.info('Should NOT show')
logger.warn('Should NOT show')
logger.error('Should NOT show')
console.log('Testing all log levels - should be muted')


// Test 5: Restore level
console.log('\n=== Restore ===')
console.log("Calling logger.setCurrentLevel('debug')\n")
logger.setCurrentLevel('debug')
logger.debug('All tests completed successfully!')
logger.info('All tests completed successfully!')
logger.warn('All tests completed successfully!')
logger.error('All tests completed successfully!')

console.log('\nNode Production Mode testing completed!')
console.log('\n=======================================')
