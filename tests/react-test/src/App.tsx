import { useState, useEffect } from 'react'
import './App.css'
//import { showCurrentLevel } from './utils.tsx'

function App() {
  const [currentLevel, setCurrentLevel] = useState('')

  useEffect(() => {
    // Test: Logger should work without imports
    logger.info('React component mounted - no import needed! - App.tsx (line 10)')
    setCurrentLevel(logger.getCurrentLevel())
  }, [])

  const testLogger = () => {
    console.log('=== Available logs for current log level ===')
    logger.debug('Debug from React component - App.tsx (line 16)')
    logger.info('Info from React component - App.tsx (line 17)')
    logger.warn('Warning from React component - App.tsx (line 18)')
    logger.error('Error from React component - App.tsx (line 19)')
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
    //showCurrentLevel();
  }

  const setLevelInfo = () => {
    console.log('\n=== Level Changed to info ===')
    console.log("Calling logger.setCurrentLevel('info')")
    logger.setCurrentLevel('info')
    setCurrentLevel(logger.getCurrentLevel())
    //showCurrentLevel();
  }

  const setLevelWarn = () => {
    console.log('\n=== Level Changed to warn ===')
    console.log("Calling logger.setCurrentLevel('warn')")
    logger.setCurrentLevel('warn')
    setCurrentLevel(logger.getCurrentLevel())
    //showCurrentLevel();
  }

  const setLevelError = () => {
    console.log('\n=== Level Changed to error ===')
    console.log("Calling logger.setCurrentLevel('error')")
    logger.setCurrentLevel('error')
    setCurrentLevel(logger.getCurrentLevel())
    //showCurrentLevel();
  }

  const setLevelMute = () => {
    console.log('\n=== Level Changed to mute ===')
    console.log("Calling logger.setCurrentLevel('mute')")
    logger.setCurrentLevel('mute')
    setCurrentLevel(logger.getCurrentLevel())
    //showCurrentLevel();
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Testing logger-global in React</h1>
        <button onClick={testLogger}>Test All Logs</button>        
        <p>Current Log Level: <strong>{currentLevel}</strong></p>
        <br />
        <h3>Production Control:</h3>
        <button onClick={() => allowInProduction(true)}>Allow In Production TRUE</button>
        <button onClick={() => allowInProduction(false)}>Allow In Production FALSE</button>
        <br />
        <h3>Log Level Control:</h3>
        <div style={{ display: 'flex', gap: '10px', margin: '20px' }}>
          <button onClick={setLevelDebug}>Set Level Debug</button>
          <button onClick={setLevelInfo}>Set Level Info</button>
          <button onClick={setLevelWarn}>Set Level Warn</button>
          <button onClick={setLevelError}>Set Level Error</button>
          <button onClick={setLevelMute}>Set Level Mute</button>
        </div>
        
        <p>Check browser console (F12)!</p>
      </header>
    </div>
  )
}

export default App
