# Premium Desktop Audio Player

A high-performance, modern, and frameless desktop audio player built with Electron, React, and Vite.

## Features
- **Local Audio Streaming:** Securely handles and plays `.mp3` files directly from your filesystem using a custom privileged `media://` protocol via Electron.
- **Modern Frameless UI:** A tailored, seamless interface featuring a custom drag-region for window movement and native OS integration.
- **Performance Optimized:** 
  - `React.memo` and hooked state management ensure only the required UI components re-render during playback ticks, conserving CPU cycles.
  - Development tools and console logging are stripped out of the production build for maximum speed.
- **Lightweight Executable:** Packaged smartly by moving React to `devDependencies` and using maximum `.asar` compression to ensure minimal file size for the final `.exe` installer.

## Running the Project

### Prerequisites
- Node.js installed on your machine.

### Development Mode
To start the app instantly for testing UI and functions without packaging an `.exe`:
```bash
npm install
npm run dev
```

### Production Build
To generate the final Windows installer `.exe`:
```bash
# Wait for the build and extraction processes to complete
# Requires Administrator / Developer Mode privileges on Windows to create symbolic links
npm run dist
```
The packaged software will be output to the `dist/` directory.

## Tech Stack
- **Electron Shell:** Handles native device APIs like file dialogue selection and secure local file streaming.
- **React 19:** Powers the user interface and UI state efficiently.
- **Vite:** Rapid frontend tooling to bundle the assets natively.
- **Vanilla CSS:** Highly custom UI design with minimal external dependencies.
