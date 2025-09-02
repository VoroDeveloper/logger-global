<template>
  <div>
    <h1>Testing logger-global v1.1.0 in Vue 3</h1>
    <button @click="testLogger">Test All Logs</button>
    <br />
    <button @click="testUtils">Test Utils Logs</button>
    <br />
    <button @click="testExtendedFunctionality">Test Extended Functionality</button> (Require Level debug or info)
    <br />        
    <p>Current Log Level: <strong>{{ currentLevel }}</strong></p>
    <h3>Production Control:</h3>
    <button @click="allowInProduction(true)">Allow In Production TRUE</button>
    <button @click="allowInProduction(false)">Allow In Production FALSE</button>
    <h3>Log Level Control:</h3>
    <button @click="setLevelDebug">Set Level Debug</button>
    <button @click="setLevelInfo">Set Level Info</button>
    <button @click="setLevelWarn">Set Level Warn</button>
    <button @click="setLevelError">Set Level Error</button>
    <button @click="setLevelMute">Set Level Mute</button>
    <p>Check browser console (F12)!</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { extendedFunctionalityTest } from './extended-functionality-test.js';
import { showCurrentLevel } from './utils.ts'
// Logger is initialized globally, no need to import. You can use it directly.

const currentLevel = ref(logger.getCurrentLevel())
const production = ref(false)

const testLogger = () => {
  console.log('=== Available logs for current log level ===')
  logger.debug('Debug message from Vue component')
  logger.info('Info message from Vue component')
  logger.warn('Warning message from Vue component')
  logger.error('Error message from Vue component')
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
  currentLevel.value = logger.getCurrentLevel()
}

const setLevelDebug = () => {
  console.log('\n=== Level Changed to debug ===')
  console.log("Calling logger.setCurrentLevel('debug')")
  logger.setCurrentLevel('debug')
  currentLevel.value = logger.getCurrentLevel()
  //showCurrentLevel();
}

const setLevelInfo = () => {
  console.log('\n=== Level Changed to info ===')
  console.log("Calling logger.setCurrentLevel('info')")
  logger.setCurrentLevel('info')
  currentLevel.value = logger.getCurrentLevel()
  //showCurrentLevel();
}

const setLevelWarn = () => {
  console.log('\n=== Level Changed to warn ===')
  console.log("Calling logger.setCurrentLevel('warn')")
  logger.setCurrentLevel('warn')
  currentLevel.value = logger.getCurrentLevel()
  //showCurrentLevel();
}

const setLevelError = () => {
  console.log('\n=== Level Changed to error ===')
  console.log("Calling logger.setCurrentLevel('error')")
  logger.setCurrentLevel('error')
  currentLevel.value = logger.getCurrentLevel()
  //showCurrentLevel();
}

const setLevelMute = () => {
  console.log('\n=== Level Changed to mute ===')
  console.log("Calling logger.setCurrentLevel('mute')")
  logger.setCurrentLevel('mute')
  currentLevel.value = logger.getCurrentLevel()
  //showCurrentLevel();
}

</script>

<style src="./App.css"></style>
