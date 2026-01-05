# YouTube Error 153 Debug Tool (React)

A comprehensive React application for testing and debugging YouTube Error 153 issues across different platforms.

## Features

- ✅ **Platform Detection** - Automatically detects your operating system
- 🎬 **Live Video Preview** - Test videos with your configuration in real-time
- ⚙️ **Full Configuration** - Toggle all YouTube player parameters and iframe attributes
- 🔄 **React Player Toggle** - Switch between react-player and native iframe
- 📋 **Code Generation** - Automatically generates HTML, React Player, and iframe code
- 🎨 **Premium UI** - Modern gradient design with smooth animations
- 📱 **Responsive** - Works on desktop, tablet, and mobile devices

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

## Build

```bash
npm run build
```

## Dependencies

- **React** 18.3.1
- **react-player** 2.12.0 - YouTube player component
- **Vite** 7.3.0 - Build tool
- **TypeScript** 5.6.2

## Usage

1. **Enter a YouTube video ID or URL** in the input field
2. **Configure player parameters** using the checkboxes:
   - `playsinline` (Critical for iOS)
   - `autoplay`, `mute`, `controls`
   - `modestbranding`, `rel`, `fs`
   - `enablejsapi`, `loop`, `disablekb`

3. **Configure iframe attributes**:
   - `allowfullscreen`
   - `allow` permissions (autoplay, encrypted-media, gyroscope, picture-in-picture)

4. **Toggle between React Player and iframe** implementation
5. **Click "Load Video"** to test your configuration
6. **Copy the generated code** for use in your project

## Testing Error 153

Error 153 is a YouTube playback restriction error that commonly occurs when:

- Missing `playsinline=1` parameter on iOS devices
- Incorrect iframe `allow` attributes
- CORS/CSP violations
- Video privacy restrictions
- Missing HTTPS
- Region restrictions or embed disabled by uploader

### iOS Testing

For iOS testing, the `playsinline=1` parameter is **critical**. Without it, videos may fail to play inline and trigger Error 153.

### Platform-Specific Issues

- **iOS WebView**: Requires `playsinline=1` for inline playback
- **Web Browsers**: More permissive but can still fail with restrictive CSP
- **Safari**: Has similar restrictions to iOS

## Code Examples

The tool generates three types of code:

1. **HTML iframe Embed** - Standard iframe implementation
2. **React Player** - Using react-player package with full configuration
3. **YoutubeEmbed Component** - Simplified component approach

## Troubleshooting

- Check browser console for error messages
- Verify video is not restricted by uploader
- Test with different video IDs
- Ensure HTTPS is being used
- Try different parameter combinations

## License

MIT
