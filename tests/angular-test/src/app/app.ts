import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
//import { showCurrentLevel } from './utils'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',  // ← Usa el archivo app.html existente
  // O puedes usar template inline:
  // template: `<div>Tu HTML aquí</div>`
  styleUrls: ['./app.css']    // ← O styles inline
})
export class App implements OnInit {
  currentLevel = signal('debug');

  ngOnInit() {
    // ✅ Logger ya es global - úsalo directamente
    this.currentLevel.set(logger.getCurrentLevel());
  }

  testLogger() {
    console.log('=== Available logs for current log level ===');
    logger.debug('Debug from Angular - app.ts (line 24)');
    logger.info('Info from Angular - app.ts (line 25)');
    logger.warn('Warning from Angular - app.ts (line 26)');
    logger.error('Error from Angular - app.ts (line 27)');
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
    //showCurrentLevel(); // Call the function to show current level
  }
}
