<template>
  <div>
    <h1>Testing logger-global in Vue 3</h1>
    <button @click="testLogger">Test Logger</button>
    <p>Current Log Level: <strong>{{ currentLevel }}</strong></p>
    <br>
    <h3>Production Control:</h3>
    <button @click="allowInProduction(true)">Allow In Production TRUE</button>
    <button @click="allowInProduction(false)">Allow In Production FALSE</button>
    <br>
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
//import { showCurrentLevel } from './utils'

const currentLevel = ref(logger.getCurrentLevel())
const production = ref(false)

const testLogger = () => {
  console.log('=== Available logs for current log level ===')
  logger.debug('Debug from Vue component - App.vue (line 23)')
  logger.info('Info from Vue component - App.vue (line 24)')
  logger.warn('Warning from Vue component - App.vue (line 25)')
  logger.error('Error from Vue component - App.vue (line 26)')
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
