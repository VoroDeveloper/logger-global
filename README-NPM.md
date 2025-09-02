# logger-global v1.1.0

[![npm version](https://badge.fury.io/js/logger-global.svg)](https://badge.fury.io/js/logger-global)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Bundle Size](https://img.shields.io/bundlephobia/minzip/logger-global)](https://bundlephobia.com/package/logger-global)
[![Last Commit](https://img.shields.io/github/last-commit/vorodeveloper/logger-global.svg)](https://github.com/vorodeveloper/logger-global/commits/main)
[![GitHub Issues](https://img.shields.io/github/issues/vorodeveloper/logger-global.svg)](https://github.com/vorodeveloper/logger-global/issues)
[![Downloads](https://img.shields.io/npm/dm/logger-global.svg)](https://www.npmjs.com/package/logger-global)
[![GitHub Stars](https://img.shields.io/github/stars/vorodeveloper/logger-global.svg)](https://github.com/vorodeveloper/logger-global/stargazers)

---

Global lightweight logger for Node, browser, and modern JavaScript/TypeScript frameworks (Vue, React, Angular, etc), featuring emojis, theme detection, timestamps, caller tracing, and automatic mute mode in production. Supports multiple arguments and complex data types.

---

## Features

- **Universal** - Works in **Node.js** and all modern **browsers**
- **Framework-ready:** Vue, React, Angular, etc.
- **Multiple arguments support:** Log several values in one call.
- **Complex data types:** Full support for objects, arrays, functions, dates, errors, Map, Set, BigInt, Symbol, and circular references.
- **One-time import** - Import once, use everywhere globally
- **Global availability** - No need for imports in every file
- **Configurable Log Levels** - debug, info, warn, error, mute
- **Beautiful Output** - Emojis, colorful and well-formatted logs
- **Theme detection** - Colorful adaptable to theme light/dark
- **Timestamps** and **source tracing included**
- **Improved formatting:** Each argument appears on a separate line for clarity.
- **Environment Aware** - Different behaviors for development/production
- **Production control:** Easily enable/disable logs in production.
- **Zero Dependencies** - Ultra-lightweight and fast
- **Well Tested** - Comprehensive test suite

---

## Installation

```bash
npm install logger-global
# or
yarn add logger-global
# or
pnpm add logger-global
```

---

## Quick Usage

```typescript
// Import once in your main file
import logger from 'logger-global'

// Use anywhere in your app without additional imports
logger.debug('What is happening?')
logger.info('Hello, world!')
logger.warn('This is a warning')
logger.error('Something went wrong')
```

---

## Visual Output Examples

### Light Theme

#### Node
![Node Terminal Light Output](https://raw.githubusercontent.com/VoroDeveloper/logger-global/main/screenshots/node-output-light.png)

#### Browser
![Browser Console Light Output](https://raw.githubusercontent.com/VoroDeveloper/logger-global/main/screenshots/browser-output-light.png)

### Dark Theme

#### Node
![Node Terminal Dark Output](https://raw.githubusercontent.com/VoroDeveloper/logger-global/main/screenshots/node-output-dark.png)

#### Browser
![Browser Console Dark Output](https://raw.githubusercontent.com/VoroDeveloper/logger-global/main/screenshots/browser-output-dark.png)


### New in v1.1.0
![Example new in v1.1.0 Light Output ](https://raw.githubusercontent.com/VoroDeveloper/logger-global/main/screenshots/example-node-v110-light.png)

![Example new in v1.1.0 Dark Output ](https://raw.githubusercontent.com/VoroDeveloper/logger-global/main/screenshots/example-node-v110-dark.png)

---

## Documentation

For full features, advanced usage, and examples, see the [GitHub README](https://github.com/vorodeveloper/logger-global#readme).

---

## License

MIT © 2025 [VoroDeveloper](https://github.com/vorodeveloper)

This project is licensed under the [MIT License](https://github.com/vorodeveloper/logger-global/blob/main/LICENSE) – see the LICENSE file for details.

---

## Show your support

This logger is **free and open source**.

I hope you find this logger useful!  

Contributions, issues and feature requests are welcome!

If you end up using it in your project, a mention would be appreciated — and suggestions or improvements are always welcome.

### Reporting Issues

Feel free to open an issue or submit a pull request if you have ideas, bugs, or feature requests.

Please use the [GitHub Issues](https://github.com/vorodeveloper/logger-global/issues) page to report bugs or request features.


### How Support

* ⭐ **Star this repository** - Increases its visibility and helps others find it
* 🐛 **Report bugs** - Contributes to improving the quality of the project for everyone
* 💡 **Suggest features** - Your input can shape the future of the logger
* 📢 **Share with colleagues** - Helps grow our community
* 📝 **Write a review** - Share your experience

---


## Author

**VoroDeveloper**  
*Full-Stack Developer*

[![GitHub](https://img.shields.io/badge/GitHub-vorodeveloper-373839?style=flat-square&logo=github&logoColor=white)](https://github.com/vorodeveloper)
[![Email](https://img.shields.io/badge/Email-contact@vorodeveloper.com-3A3B3C?style=flat-square&logo=gmail&logoColor=white)](mailto:contact@vorodeveloper.com)
[![Website](https://img.shields.io/badge/Website-vorodeveloper.com-3D3E3F?style=flat-square&logo=google-chrome&logoColor=white)](https://vorodeveloper.com)

*Also on [LinkedIn](https://linkedin.com/in/vorodeveloper) and [Twitter](https://x.com/vorodeveloper)*

---

*Last updated: September 2025*
