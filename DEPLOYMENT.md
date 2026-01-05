# Deployment Guide

## Quick Deploy to GitHub Pages

### Step 1: Create GitHub Repository

```bash
cd /home/paramveer/winBackup/CCC/connect/test-youtube-iframe

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: YouTube Error 153 Debug Tool"

# Create repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/test-youtube-iframe.git
git branch -M main
git push -u origin main
```

### Step 2: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. The workflow will automatically deploy on push

### Step 3: Access Your Site

After deployment completes (2-3 minutes):

- **HTML Version**: `https://YOUR_USERNAME.github.io/test-youtube-iframe/`
- **React Version**: `https://YOUR_USERNAME.github.io/test-youtube-iframe/react/`

## Alternative: Manual Deployment

### Deploy HTML Version Only (Simplest)

```bash
# Just need the HTML file
git add index.html
git commit -m "Add HTML debug tool"
git push

# In GitHub Settings → Pages:
# Source: Deploy from a branch
# Branch: main / (root)
```

### Deploy React Version to Netlify

```bash
# Build the React app
cd react-youtube-debug
npm run build

# Drag and drop the 'dist' folder to:
# https://app.netlify.com/drop
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy React version
cd react-youtube-debug
vercel --prod
```

### Deploy to Cloudflare Pages

1. Push code to GitHub
2. Go to [Cloudflare Pages](https://pages.cloudflare.com)
3. Connect repository
4. Build settings:
   - **Build command**: `cd react-youtube-debug && npm run build`
   - **Build output directory**: `react-youtube-debug/dist`
   - **Root directory**: `/`

## Testing Deployment

After deployment, test:

1. ✅ HTML version loads
2. ✅ React version loads
3. ✅ Platform detection works
4. ✅ Video player loads
5. ✅ Code generation works
6. ✅ All checkboxes functional
7. ✅ Responsive on mobile

## Troubleshooting

### React App Shows 404

Update `vite.config.ts` base path:
```typescript
base: '/YOUR_REPO_NAME/react/'
```

### GitHub Actions Failing

Check:
- Node version compatibility
- npm install succeeds locally
- Build command works locally

### Videos Not Loading

This is expected for:
- Videos with embedding disabled
- Age-restricted videos
- Region-restricted videos

The tool is working correctly; test with different video IDs.

## Custom Domain (Optional)

1. Add `CNAME` file with your domain
2. Configure DNS:
   ```
   CNAME: your-domain.com → YOUR_USERNAME.github.io
   ```
3. Enable HTTPS in GitHub Pages settings
