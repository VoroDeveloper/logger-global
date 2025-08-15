import 'logger-global'
//import { showCurrentLevel } from './utils.js'

console.log('Testing Development Mode (NODE_ENV=development)')
console.log('Environment:', process.env.NODE_ENV)

// Test 1: Funcionamiento básico
console.log('=== Basic Functionality === (By default Level Debug)')
logger.debug('Debug message - test-dev.js (line 9)')
logger.info('Info message - test-dev.js (line 10)') 
logger.warn('Warning message - test-dev.js (line 11)')
logger.error('Error message - test-dev.js (line 12)')

// Test 2: API methods
console.log('\n=== API Methods === (Output should show debug)')
console.log('Calling logger.getCurrentLevel()')
console.log('Initial level:', logger.getCurrentLevel())
console.log('\n=== API Methods & Caller Information ===')
//console.log('Calling showCurrentLevel() function from another file')
//showCurrentLevel();

// Test 3: Set level warn
console.log('\n=== Level Changed to warn ===')
console.log("Calling logger.setCurrentLevel('warn')")
logger.setCurrentLevel('warn')
logger.debug('Should NOT show - test-dev.js (line 26)')
logger.info('Should NOT show - test-dev.js (line 27)')
logger.warn('Should SHOW - Warning - Should NOT show debug and info log - test-dev.js (line 28)')
logger.error('Should SHOW - Error - Should NOT show debug and info log - test-dev.js (line 29)')

// Test 4:  Set level mute
console.log('\n=== Level Changed to mute ===')
console.log("Calling logger.setCurrentLevel('mute')")
logger.setCurrentLevel('mute')
logger.debug('Should NOT show - test-dev.js (line 35)')
logger.info('Should NOT show - test-dev.js (line 36)')
logger.warn('Should NOT SHOW - test-dev.js (line 37)')
logger.error('Should NOT SHOW - test-dev.js (line 38)')
console.log('Testing all log levels - should be muted')


// Test 5: Restore level
console.log('\n=== Restore ===')
console.log("Calling logger.setCurrentLevel('debug')")
logger.setCurrentLevel('debug')
logger.debug('All tests completed successfully! - test-dev.js (line 46)')
logger.info('All tests completed successfully! - test-dev.js (line 47)')
logger.warn('All tests completed successfully! - test-dev.js (line 48)')
logger.error('All tests completed successfully! - test-dev.js (line 49)')

console.log('\nNode Development Mode testing completed!')
console.log('\n========================================\n')
