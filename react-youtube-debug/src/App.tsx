import { useState } from 'react';
import ReactPlayer from 'react-player';
import './App.css';

interface PlayerConfig {
  playsinline: boolean;
  autoplay: boolean;
  mute: boolean;
  controls: boolean;
  modestbranding: boolean;
  rel: boolean;
  fs: boolean;
  enablejsapi: boolean;
  loop: boolean;
  disablekb: boolean;
}

interface IframeAttributes {
  allowfullscreen: boolean;
  'allow-autoplay': boolean;
  'allow-encrypted-media': boolean;
  'allow-gyroscope': boolean;
  'allow-picture-in-picture': boolean;
}

function App() {
  const [videoId, setVideoId] = useState('dQw4w9WgXcQ');
  const [useReactPlayer, setUseReactPlayer] = useState(true);
  const [showPlayer, setShowPlayer] = useState(false);

  const [config, setConfig] = useState<PlayerConfig>({
    playsinline: true,
    autoplay: false,
    mute: false,
    controls: true,
    modestbranding: true,
    rel: false,
    fs: true,
    enablejsapi: true,
    loop: false,
    disablekb: false,
  });

  const [iframeAttrs, setIframeAttrs] = useState<IframeAttributes>({
    allowfullscreen: true,
    'allow-autoplay': true,
    'allow-encrypted-media': true,
    'allow-gyroscope': true,
    'allow-picture-in-picture': true,
  });

  const detectPlatform = () => {
    const ua = navigator.userAgent;
    const platform = navigator.platform;

    if (/iPad|iPhone|iPod/.test(ua) && !('MSStream' in window)) {
      return 'iOS';
    } else if (/Android/.test(ua)) {
      return 'Android';
    } else if (/Mac/.test(platform)) {
      return 'macOS';
    } else if (/Win/.test(platform)) {
      return 'Windows';
    } else if (/Linux/.test(platform)) {
      return 'Linux';
    }
    return 'Unknown';
  };

  const extractVideoId = (input: string): string => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = input.match(regex);
    return match ? match[1] : input.trim();
  };

  const toggleConfig = (key: keyof PlayerConfig) => {
    setConfig(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleIframeAttr = (key: keyof IframeAttributes) => {
    setIframeAttrs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const buildEmbedUrl = () => {
    const id = extractVideoId(videoId);
    const params = new URLSearchParams();

    Object.entries(config).forEach(([key, value]) => {
      if (value) params.append(key, '1');
    });

    return `https://www.youtube.com/embed/${id}?${params.toString()}`;
  };

  const buildAllowAttribute = () => {
    const allows: string[] = [];

    if (iframeAttrs['allow-autoplay']) allows.push('autoplay');
    if (iframeAttrs['allow-encrypted-media']) allows.push('encrypted-media');
    if (iframeAttrs['allow-gyroscope']) allows.push('gyroscope');
    if (iframeAttrs['allow-picture-in-picture']) allows.push('picture-in-picture');

    return allows.join('; ');
  };

  const generateCode = () => {
    const id = extractVideoId(videoId);
    const url = buildEmbedUrl();
    const allow = buildAllowAttribute();

    const htmlCode = `<!-- HTML iframe Embed -->
<iframe
    src="${url}"
    allow="${allow}"
    ${iframeAttrs.allowfullscreen ? 'allowfullscreen' : ''}
    title="YouTube Video Player"
    width="560"
    height="315"
></iframe>`;

    const reactPlayerCode = `// React Player (react-player package)
import ReactPlayer from 'react-player/lazy';

<ReactPlayer
    url="https://www.youtube.com/watch?v=${id}"
    playing={${config.autoplay}}
    controls={${config.controls}}
    muted={${config.mute}}
    width="100%"
    height="100%"
    config={{
        youtube: {
            playerVars: {
${config.playsinline ? '                playsinline: 1,' : ''}
${config.modestbranding ? '                modestbranding: 1,' : ''}
${config.rel ? '                rel: 1,' : ''}
${config.fs ? '                fs: 1,' : ''}
${config.enablejsapi ? '                enablejsapi: 1,' : ''}
${config.loop ? '                loop: 1,' : ''}
${config.disablekb ? '                disablekb: 1' : ''}
            }
        }
    }}
/>`;

    const youtubeEmbedCode = `// YoutubeEmbed Component
<iframe
    title="Youtube"
    width="560"
    height="315"
    src="https://www.youtube.com/embed/${id}?${config.playsinline ? 'playsinline=1&' : ''}${config.modestbranding ? 'modestbranding=1' : ''}"
    allow="${allow}"
    ${iframeAttrs.allowfullscreen ? 'allowFullScreen' : ''}
/>`;

    return `${htmlCode}\n\n${reactPlayerCode}\n\n${youtubeEmbedCode}`;
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(generateCode());
      alert('Code copied to clipboard!');
    } catch (err) {
      alert('Failed to copy code: ' + err);
    }
  };

  const loadVideo = () => {
    setShowPlayer(true);
    setTimeout(() => {
      document.getElementById('player-container')?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }, 100);
  };

  const clearPlayer = () => {
    setShowPlayer(false);
  };

  return (
    <div className="app">
      <div className="container">
        <h1>
          YouTube Error 153 Debug Tool
          <span className="platform-indicator">{detectPlatform()}</span>
        </h1>
        <p className="subtitle">Test and debug YouTube embed configurations across platforms</p>

        {/* Video Configuration */}
        <div className="config-section">
          <h2>Video Configuration</h2>
          <div className="input-group">
            <label htmlFor="videoUrl">YouTube Video URL or ID:</label>
            <input
              type="text"
              id="videoUrl"
              placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ or dQw4w9WgXcQ"
              value={videoId}
              onChange={(e) => setVideoId(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="checkbox-item">
              <input
                type="checkbox"
                checked={useReactPlayer}
                onChange={(e) => setUseReactPlayer(e.target.checked)}
              />
              <span>Use ReactPlayer (vs iframe)</span>
            </label>
          </div>
        </div>

        {/* Player Parameters */}
        <div className="config-section">
          <h2>Player Parameters</h2>
          <div className="checkbox-group">
            {Object.entries(config).map(([key, value]) => (
              <div key={key} className="checkbox-item">
                <input
                  type="checkbox"
                  id={key}
                  checked={value}
                  onChange={() => toggleConfig(key as keyof PlayerConfig)}
                />
                <label htmlFor={key}>
                  {key}
                  {key === 'playsinline' && ' (iOS Critical)'}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* iframe Attributes */}
        <div className="config-section">
          <h2>iframe Attributes</h2>
          <div className="checkbox-group">
            {Object.entries(iframeAttrs).map(([key, value]) => (
              <div key={key} className="checkbox-item">
                <input
                  type="checkbox"
                  id={key}
                  checked={value}
                  onChange={() => toggleIframeAttr(key as keyof IframeAttributes)}
                />
                <label htmlFor={key}>
                  {key.replace('allow-', 'allow: ')}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="button-group">
          <button onClick={loadVideo}>🎬 Load Video</button>
          <button className="secondary" onClick={clearPlayer}>🗑️ Clear Player</button>
          <button className="secondary" onClick={copyCode}>📋 Copy Code</button>
        </div>

        {/* Info Box */}
        <div className="info-box">
          <strong>💡 Testing Tips:</strong>
          <ul>
            <li>For iOS testing: Use Safari or test in iOS Simulator/Device</li>
            <li>Error 153 typically requires <code>playsinline=1</code> on iOS</li>
            <li>Check browser console for additional error messages</li>
            <li>Some videos may be restricted from embedding by the uploader</li>
          </ul>
        </div>

        {/* Player Container */}
        {showPlayer && (
          <div id="player-container" className="player-container fade-in">
            <div className="player-wrapper">
              {useReactPlayer ? (
                <ReactPlayer
                  url={`https://www.youtube.com/watch?v=${extractVideoId(videoId)}`}
                  playing={config.autoplay}
                  controls={config.controls}
                  muted={config.mute}
                  width="100%"
                  height="100%"
                  style={{ position: 'absolute', top: 0, left: 0 }}
                  config={{
                    youtube: {
                      playerVars: {
                        playsinline: config.playsinline ? 1 : 0,
                        modestbranding: config.modestbranding ? 1 : 0,
                        rel: config.rel ? 1 : 0,
                        fs: config.fs ? 1 : 0,
                        enablejsapi: config.enablejsapi ? 1 : 0,
                        loop: config.loop ? 1 : 0,
                        disablekb: config.disablekb ? 1 : 0,
                      },
                    },
                  }}
                />
              ) : (
                <iframe
                  src={buildEmbedUrl()}
                  allow={buildAllowAttribute()}
                  allowFullScreen={iframeAttrs.allowfullscreen}
                  title="YouTube Video Player"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    border: 'none',
                  }}
                />
              )}
            </div>
          </div>
        )}

        {/* Code Output */}
        <div className="code-output">
          <strong>Generated Code:</strong>
          <pre>{showPlayer ? generateCode() : 'Click "Load Video" to generate code'}</pre>
        </div>
      </div>
    </div>
  );
}

export default App;
