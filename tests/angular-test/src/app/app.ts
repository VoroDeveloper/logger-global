import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { extendedFunctionalityTest } from './extended-functionality-test';
import { showCurrentLevel } from './utils';
// Logger is initialized globally, no need to import. You can use it directly.

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']  
})
export class App implements OnInit {
  currentLevel = signal('debug');

  ngOnInit() {
    this.currentLevel.set(logger.getCurrentLevel());
  }

  testLogger() {
    console.log('=== Available logs for current log level ===');
    logger.debug('Debug message from Angular component');
    logger.info('Info message from Angular component');
    logger.warn('Warning message from Angular component');
    logger.error('Error message from Angular component');
  }

  testUtils() {
    console.log('=== Testing logs from utils.ts ===');
    showCurrentLevel();
  }

  testExtendedFunctionality() {
    extendedFunctionalityTest();
  }
  
  allowInProduction(allow: boolean) {
    console.log(`=== ${allow ? 'Enabling' : 'Disabling'} production logs ===`);
    logger.allowInProduction(allow);
    this.currentLevel.set(logger.getCurrentLevel());
  }

  setLevel(level:string) {
    console.log(`\n=== Level changed to ${level.toUpperCase()} ===`);
    switch (level) {
      case 'debug':
        logger.setCurrentLevel('debug');
        break;
      case 'info':
        logger.setCurrentLevel('info');
        break;
      case 'warn':
        logger.setCurrentLevel('warn');
        break;
      case 'error':
        logger.setCurrentLevel('error');
        break;
      case 'mute':
        logger.setCurrentLevel('mute');
        break;
      default:
        console.warn(`Unknown log level: ${level}`);
    }
    this.currentLevel.set(logger.getCurrentLevel());
  }
}
