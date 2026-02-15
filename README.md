# ZuZu Electron

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub release](https://img.shields.io/github/release/AungMyoKyaw/zuzu-menubar-app.svg)](https://github.com/AungMyoKyaw/zuzu-menubar-app/releases/latest)

> Zawgyi <=> Unicode Converter that lives in your menu bar.

<img src="./assets/zuzu.gif" alt="zuzu" align="right" width="300">

## Overview

ZuZu is a lightweight Electron application that provides quick and easy conversion between Zawgyi and Unicode Myanmar text encodings. It lives in your menu bar for instant access.

## Features

- **Instant Conversion**: Convert between Zawgyi and Unicode with a single shortcut
- **Magic Mode**: Automatically detects input encoding and converts accordingly
- **Customizable Headers**: Add custom headers to converted text
- **Clipboard Integration**: Optionally copy converted text to clipboard
- **Desktop Notifications**: Get notified when conversion is complete
- **Auto-close Window**: Optionally close the window after conversion

## Installation

Download the latest release for your platform:

- **macOS**: [Download for Mac](https://github.com/AungMyoKyaw/zuzu-menubar-app/releases/latest)
- **Windows**: [Download for Windows](https://github.com/AungMyoKyaw/zuzu-menubar-app/releases/latest)

## Keyboard Shortcuts

### Toggle ZUZU

| Platform | Shortcut |
|----------|----------|
| macOS | <kbd>Command</kbd> + <kbd>Shift</kbd> + <kbd>Space</kbd> |
| Windows | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Space</kbd> |

### Convert

| Platform | Shortcut |
|----------|----------|
| macOS | <kbd>Command</kbd> + <kbd>Enter</kbd> |
| Windows | <kbd>Ctrl</kbd> + <kbd>Enter</kbd> |

### Open Preferences

| Platform | Shortcut |
|----------|----------|
| macOS | <kbd>Command</kbd> + <kbd>,</kbd> |
| Windows | <kbd>Ctrl</kbd> + <kbd>,</kbd> |

### Close App

| Platform | Shortcut |
|----------|----------|
| macOS | <kbd>Command</kbd> + <kbd>Q</kbd> |
| Windows | <kbd>Alt</kbd> + <kbd>F4</kbd> |

## Settings

| Option | Description |
|--------|-------------|
| **Magic** | Auto-detect input encoding and convert accordingly |
| **Zg First** | When using Magic mode, show Zawgyi text before Unicode |
| **Copy to Clipboard** | Automatically copy converted text to clipboard |
| **Close Window After Converted** | Auto-close the window after successful conversion |
| **Show Notification** | Display desktop notification after conversion |
| **Unicode Header** | Custom header for Unicode text |
| **Zawgyi Header** | Custom header for Zawgyi text |

## Development

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

### Setup

```shell
# Clone the repository
git clone https://github.com/AungMyoKyaw/zuzu-menubar-app.git
cd zuzu-menubar-app

# Install dependencies
npm install

# Start development server
npm start
```

### Build

```shell
# Build for current platform
npm run build

# Build for macOS only
npm run build:mac

# Build for Windows only
npm run build:win
```

## Tech Stack

- [Electron](https://www.electronjs.org/) - Desktop application framework
- [React](https://reactjs.org/) - UI library
- [Redux](https://redux.js.org/) - State management
- [React Router](https://reactrouter.com/) - Routing
- [knayi-myscript](https://github.com/AungMyoKyaw/knayi-myscript) - Myanmar text conversion library

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Aung Myo Kyaw**

- GitHub: [@AungMyoKyaw](https://github.com/AungMyoKyaw)
