import { useState, useEffect } from 'react'
import './App.css'
import { extendedFunctionalityTest } from './extended-functionality-test.js';
import { showCurrentLevel } from './utils.tsx'
// Logger is initialized globally, no need to import. You can use it directly.

function App() {
  const [currentLevel, setCurrentLevel] = useState('')

  useEffect(() => {
    logger.info('React component mounted - no import needed!')
    setCurrentLevel(logger.getCurrentLevel())
  }, [])

  const testLogger = () => {
    console.log('=== Available logs for current log level ===')
    logger.debug('Debug message from React component')
    logger.info('Info message from React component')
    logger.warn('Warning message from React component')
    logger.error('Error message from React component')
  }

  const testUtils = () => {
    console.log('=== Testing logs from utils.ts ===');
    showCurrentLevel();
  }

  const testExtendedFunctionality = () => {
    extendedFunctionalityTest();
  }

  const allowInProduction = (allow : boolean) => {
    console.log(`=== Allowing logging in production === ${allow}`)
    logger.allowInProduction(allow)
    setCurrentLevel(logger.getCurrentLevel())
  }

  const setLevelDebug = () => {
    console.log('\n=== Level Changed to debug ===')
    console.log("Calling logger.setCurrentLevel('debug')")
    logger.setCurrentLevel('debug')
    setCurrentLevel(logger.getCurrentLevel())
  }

  const setLevelInfo = () => {
    console.log('\n=== Level Changed to info ===')
    console.log("Calling logger.setCurrentLevel('info')")
    logger.setCurrentLevel('info')
    setCurrentLevel(logger.getCurrentLevel())
  }

  const setLevelWarn = () => {
    console.log('\n=== Level Changed to warn ===')
    console.log("Calling logger.setCurrentLevel('warn')")
    logger.setCurrentLevel('warn')
    setCurrentLevel(logger.getCurrentLevel())
  }

  const setLevelError = () => {
    console.log('\n=== Level Changed to error ===')
    console.log("Calling logger.setCurrentLevel('error')")
    logger.setCurrentLevel('error')
    setCurrentLevel(logger.getCurrentLevel())
  }

  const setLevelMute = () => {
    console.log('\n=== Level Changed to mute ===')
    console.log("Calling logger.setCurrentLevel('mute')")
    logger.setCurrentLevel('mute')
    setCurrentLevel(logger.getCurrentLevel())
  }

  return (
    <div className="App">
      <header>
        <h1>Testing logger-global v1.1.0 in React</h1>
      </header>
      <main>
        <button onClick={testLogger}>Test All Logs</button>
        <br />
        <button onClick={testUtils} className="btn-primary">Test Utils Logs</button>
        <br />
        <button onClick={testExtendedFunctionality}>Test Extended Functionality</button> (Require Level debug or info)
        <p>Current Log Level: <strong>{currentLevel}</strong></p>
        <h3>Production Control:</h3>
        <button onClick={() => allowInProduction(true)}>Allow In Production TRUE</button>
        <button onClick={() => allowInProduction(false)}>Allow In Production FALSE</button>
        <h3>Log Level Control:</h3>
        <div style={{ display: 'flex', gap: '10px', margin: '20px' }}>
          <button onClick={setLevelDebug}>Set Level Debug</button>
          <button onClick={setLevelInfo}>Set Level Info</button>
          <button onClick={setLevelWarn}>Set Level Warn</button>
          <button onClick={setLevelError}>Set Level Error</button>
          <button onClick={setLevelMute}>Set Level Mute</button>
        </div>
        <p>Check browser console (F12)!</p>
      </main>
    </div>
  )
}

export default App
