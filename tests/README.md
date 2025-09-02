# Testing logger-global

Comprehensive testing suite for **logger-global** across different environments and frameworks.


---


## Test Overview

| Environment     | Script              | Description                 | Status    |
|-----------------|---------------------|-----------------------------|-----------|
| **Angular**     | `angular-test.sh`   | Angular framework testing   | Manual    |
| **Node**        | `node-test.sh`      | Server-side testing         | Automated |
| **React**       | `react-test.sh`     | React framework testing     | Manual    |
| **Vue**         | `vue-test.sh`       | Vue framework testing       | Manual    |


---


## Test Structure

```
tests/
├── README.md           # This file
├── angular-test.sh     # Angular automated test
├── node-test.sh        # Node automated test
├── react-test.sh       # React integration test  
├── vue-test.sh         # Vue integration test
├── angular-test/       # Angular test project
│   └── angular-files   # Angular files
├── node-test/          # Node test project
│   └── node-files      # Node files
├── react-test/         # React test project
│   └── react-files     # React files
└── vue-test/           # Vue test project
    └── vue-files       # Vue files
```


---


## Test Scripts

### Node Testing

- `node-test.sh`

**Purpose:**
- Tests logger-global in pure `Node` environment

**What it does:**
1. Rebuilds the package (`npm run build`)
2. Creates npm package (`npm pack`)
3. Navigates to `node-test/` directory
4. Uninstalls previous version
5. Installs fresh package from tarball
6. Runs `node test.js`

**How to execute**

```bash
cd tests
./node-test.sh
```

**Terminal Output**

![Node Terminal Light Output](../screenshots/node-output-light.png)

![Node Terminal Dark Output](../screenshots/node-output-dark.png)



### Browser Testing

- `angular-test.sh`
- `react-test.sh`
- `vue-test.sh`

**Purpose:**
- Tests logger-global integration with Browser applications

**What it does:**
1. Rebuilds the package (`npm run build`)
2. Creates npm package (`npm pack`)
3. Navigates to `browser-test` directory
4. Uninstalls previous version
5. Installs fresh package from tarball
6. Run browser developer test
7. Run browser production test

**How to execute**

```bash
cd tests
./angular-test.sh
```

```bash
cd tests
./react-test.sh
```

```bash
cd tests
./vue-test.sh
```

**Console Output**

![Browser Console Light Output](../screenshots/browser-output-light.png)

![Browser Console Dark Output](../screenshots/browser-output-dark.png)


---


## Testing Checklist

### Node/Browser Environment

- [✅] Emoji icons display correctly
- [✅] Light/Dark theme detection and colors
- [✅] Timestamps formatted properly
- [✅] Caller information 
- [✅] Log level filtering works
- [✅] Production mode disables logs
- [✅] Configuration methods work
- [✅] Global `logger` object available


### 🛠️ Configuration Testing
- [✅] `logger.setLevel('debug')` - Shows all messages (debug + info + warn + error)
- [✅] `logger.setLevel('info')` - Shows info + warn + error messages
- [✅] `logger.setLevel('warn')` - Shows warn + error only
- [✅] `logger.setLevel('error')` - Shows error messages
- [✅] `logger.setLevel('mute')` - Hides all messages
- [✅] `logger.allowInProduction(true)` - Enables prod logging
- [✅] `logger.getLevel()` - Returns current level


---


## Reporting Issues

Feel free to open an issue or submit a pull request if you have ideas, bugs, or feature requests.

Please use the [GitHub Issues](https://github.com/vorodeveloper/logger-global/issues) page to report bugs or request features.


---

*Last updated: August 2025*
