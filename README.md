# Tauri Chat GPT Desktop Application

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
![Platform](https://img.shields.io/badge/platform-macOS-lightgrey?style=flat-square&logo=apple&logoColor=white)
![File Size](https://img.shields.io/badge/size-4.4MB-green?style=flat-square)

> A lightweight desktop application that wraps the ChatGPT website using the Tauri framework for a native macOS experience.

## Features

- Native macOS desktop application
- Lightweight (~4.4MB)
- Direct access to ChatGPT in a dedicated window
- Uses Tauri for minimal resource usage

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher)
- [Rust](https://www.rust-lang.org/tools/install)
- [Xcode Command Line Tools](https://developer.apple.com/xcode/resources/)

## Installation

1. Clone the repository:

```bash
git clone https://github.com/AungMyoKyaw/chat-gpt-tauri.git
cd chat-gpt-tauri
```

2. Install dependencies:

```bash
npm install
```

## Development

Start the development server:

```bash
npm run tauri dev
```

This will open the application in development mode with hot reloading.

## Building

Build the application for production:

```bash
npm run build
```

This creates a universal binary for macOS (supports both Intel and Apple Silicon).

## Download

[![Download for Mac](https://img.shields.io/badge/Download%20for%20Mac-blue?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/AungMyoKyaw/chat-gpt-tauri/releases/download/v0.0.1/TauriChatGPT_0.0.0_universal.dmg)

## Tech Stack

- [Tauri](https://tauri.app/) - Build smaller, faster, and more secure desktop applications
- [Rust](https://www.rust-lang.org/) - Backend logic
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) - Frontend interactions

## Project Structure

```
chat-gpt-tauri/
├── src/                  # Frontend source files
│   ├── index.html        # Main HTML file
│   ├── main.js           # JavaScript entry point
│   └── styles.css        # Application styles
├── src-tauri/            # Tauri/Rust backend
│   ├── src/
│   │   └── main.rs       # Rust entry point
│   ├── icons/            # Application icons
│   ├── Cargo.toml        # Rust dependencies
│   └── tauri.conf.json   # Tauri configuration
├── package.json          # Node.js dependencies
└── README.md
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT © [Aung Myo Kyaw](https://github.com/AungMyoKyaw)

---

## Acknowledgments

- [Tauri](https://tauri.app/) for the amazing framework
- [OpenAI](https://openai.com/) for ChatGPT
