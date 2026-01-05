# YouTube Error 153 Debug Tool

A comprehensive web application for testing and debugging YouTube Error 153 issues across different platforms.

🔗 **[Live Demo - HTML Version](https://YOUR_USERNAME.github.io/test-youtube-iframe/)**  
🔗 **[Live Demo - React Version](https://YOUR_USERNAME.github.io/test-youtube-iframe/react/)**

## Features

- ✅ **Platform Detection** - Automatically detects your operating system
- 🎬 **Live Video Preview** - Test videos with your configuration in real-time
- ⚙️ **Full Configuration** - Toggle all YouTube player parameters and iframe attributes
- 🔄 **React Player Toggle** - Switch between react-player and native iframe (React version)
- 📋 **Code Generation** - Automatically generates HTML, React Player, and iframe code
- 🎨 **Premium UI** - Modern gradient design with smooth animations
- 📱 **Responsive** - Works on desktop, tablet, and mobile devices

## Two Versions Available

### 1. Standalone HTML Version
- **Zero dependencies** - Single HTML file
- **Works offline** - No build process required
- **Instant loading** - Open directly in browser

### 2. React Version
- **React 18.3.1** with TypeScript
- **react-player 2.12.0** - Professional YouTube component
- **Vite** - Fast development and build tool
- **Toggle modes** - Switch between ReactPlayer and iframe

## Quick Start

### HTML Version
Simply open `index.html` in your browser or visit the live demo.

### React Version
```bash
cd react-youtube-debug
npm install
npm run dev
```

## Deployment

### GitHub Pages

#### Option 1: Deploy HTML Version Only
```bash
# Initialize git repository
git init
git add index.html
git commit -m "Add YouTube Error 153 Debug Tool"

# Create GitHub repository and push
git remote add origin https://github.com/YOUR_USERNAME/test-youtube-iframe.git
git branch -M main
git push -u origin main

# Enable GitHub Pages in repository settings
# Settings → Pages → Source: main branch → Save
```

#### Option 2: Deploy Both Versions
```bash
# Build React version
cd react-youtube-debug
npm run build
cd ..

# Copy React build to 'react' folder
mkdir -p react
cp -r react-youtube-debug/dist/* react/

# Commit and push
git add .
git commit -m "Add both HTML and React versions"
git push
```

### Other Free Hosting Options

#### Netlify
1. Drag and drop the folder to [netlify.com/drop](https://app.netlify.com/drop)
2. Or connect your GitHub repository for automatic deployments

#### Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy HTML version
vercel

# Deploy React version
cd react-youtube-debug
vercel
```

#### Cloudflare Pages
1. Connect your GitHub repository at [pages.cloudflare.com](https://pages.cloudflare.com)
2. Build settings for React version:
   - Build command: `npm run build`
   - Build output directory: `dist`

#### GitHub Codespaces
- Open this repository in Codespaces
- Run `npm run dev` in the React folder
- Access via the forwarded port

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

4. **Toggle between React Player and iframe** (React version only)
5. **Click "Load Video"** to test your configuration
6. **Copy the generated code** for use in your project

## Testing Error 153

Error 153 is a YouTube playback restriction error that commonly occurs when:

- ❌ Missing `playsinline=1` parameter on iOS devices
- ❌ Incorrect iframe `allow` attributes
- ❌ CORS/CSP violations
- ❌ Video privacy restrictions
- ❌ Missing HTTPS
- ❌ Region restrictions or embed disabled by uploader

### iOS Testing

For iOS testing, the `playsinline=1` parameter is **critical**. Without it, videos may fail to play inline and trigger Error 153.

## Configuration Options

### Player Parameters

| Parameter | Default | Description | iOS Critical |
|-----------|---------|-------------|--------------|
| `playsinline` | ✅ | Play inline on iOS | **YES** |
| `autoplay` | ❌ | Auto-start playback | ⚠️ |
| `mute` | ❌ | Mute video | ⚠️ |
| `controls` | ✅ | Show player controls | ❌ |
| `modestbranding` | ✅ | Minimal YouTube branding | ❌ |
| `rel` | ❌ | Show related videos | ❌ |
| `fs` | ✅ | Show fullscreen button | ❌ |
| `enablejsapi` | ✅ | Enable JavaScript API | ✅ |
| `loop` | ❌ | Loop video playback | ❌ |
| `disablekb` | ❌ | Disable keyboard controls | ❌ |

## Code Examples

The tool generates three types of code:

1. **HTML iframe Embed** - Standard iframe implementation
2. **React Player** - Using react-player package with full configuration
3. **YoutubeEmbed Component** - Simplified component approach

## Browser Support

- ✅ Chrome (Desktop & Mobile)
- ✅ Firefox (Desktop & Mobile)
- ✅ Safari (Desktop & iOS)
- ✅ Edge (Desktop)
- ✅ Samsung Internet (Android)

## Resources

- [YouTube IFrame API Documentation](https://developers.google.com/youtube/iframe_api_reference)
- [YouTube Player Parameters](https://developers.google.com/youtube/player_parameters)
- [React Player Documentation](https://www.npmjs.com/package/react-player)
- [iOS WKWebView Policies](https://developer.apple.com/documentation/webkit/wkwebview)

## License

MIT

## Contributing

Issues and pull requests are welcome!
