# Deployment Guide

Learn how to deploy your KeySpace template to various hosting platforms.

## Table of Contents

1. [Building for Production](#building-for-production)
2. [Vercel Deployment](#vercel-deployment)
3. [Netlify Deployment](#netlify-deployment)
4. [GitHub Pages](#github-pages)
5. [Other Platforms](#other-platforms)
6. [Environment Variables](#environment-variables)
7. [Performance Optimization](#performance-optimization)

---

## Building for Production

Before deploying, create an optimized production build:

```bash
npm run build
```

This creates a `dist/` folder with:
- Minified JavaScript
- Optimized CSS
- Compressed assets
- Source maps (optional)

### Build Output

```
dist/
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [images]
└── index.html
```

### Testing Production Build Locally

```bash
npm run preview
```

Opens production build at `http://localhost:4173`

---

## Vercel Deployment

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel
```

Follow the prompts:
- Set up and deploy: Y
- Which scope: Select your account
- Link to existing project: N
- Project name: keyspace
- Directory: ./
- Override settings: N

4. **Production Deployment**:
```bash
vercel --prod
```

### Method 2: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click "Deploy"

### Vercel Configuration (Optional)

Create `vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

---

## Netlify Deployment

### Method 1: Drag & Drop

1. Build your project:
```bash
npm run build
```

2. Go to [netlify.com](https://www.netlify.com/)
3. Drag the `dist/` folder to the deploy area

### Method 2: Netlify CLI

1. **Install Netlify CLI**:
```bash
npm install -g netlify-cli
```

2. **Login**:
```bash
netlify login
```

3. **Initialize**:
```bash
netlify init
```

4. **Deploy**:
```bash
netlify deploy --prod
```

### Method 3: GitHub Integration

1. Push code to GitHub
2. Go to Netlify
3. Click "New site from Git"
4. Connect GitHub repository
5. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click "Deploy site"

### Netlify Configuration

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## GitHub Pages

### Step 1: Install gh-pages

```bash
npm install --save-dev gh-pages
```

### Step 2: Update vite.config.js

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',  // Replace with your repo name
})
```

### Step 3: Add Deploy Scripts

Update `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Step 4: Deploy

```bash
npm run deploy
```

Your site will be live at:
```
https://your-username.github.io/your-repo-name/
```

### GitHub Actions (Automated Deployment)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm install
    
    - name: Build
      run: npm run build
    
    - name: Deploy
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

---

## Other Platforms

### Cloudflare Pages

1. Connect GitHub repository
2. Build settings:
   - **Build command**: `npm run build`
   - **Build output**: `dist`
3. Deploy

### Railway

1. Connect GitHub repository
2. Add build command: `npm run build`
3. Set start command: `npx serve dist`
4. Deploy

### Heroku

Not recommended for static sites. Use Vercel or Netlify instead.

### AWS S3 + CloudFront

1. Build project
2. Upload `dist/` to S3 bucket
3. Enable static website hosting
4. Configure CloudFront distribution
5. Update DNS

### DigitalOcean App Platform

1. Connect GitHub repository
2. Detect as Vite app
3. Deploy automatically

---

## Environment Variables

### Development

Create `.env.local`:

```env
VITE_API_URL=https://api.example.com
VITE_APP_NAME=KeySpace
```

Access in code:

```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

### Production

#### Vercel
Add in dashboard: Settings → Environment Variables

#### Netlify
Add in dashboard: Site settings → Build & deploy → Environment

#### GitHub Pages
Use GitHub Secrets in Actions workflow

**Note**: Only variables prefixed with `VITE_` are exposed to client.

---

## Performance Optimization

### Before Deployment

1. **Optimize Images**:
```bash
# Use image optimization tools
npm install -D vite-plugin-imagemin
```

2. **Enable Compression**:

Most platforms enable gzip/brotli automatically.

3. **Lazy Loading**:

```jsx
const HeavyComponent = lazy(() => import('./HeavyComponent'));
```

4. **Remove Console Logs**:

Add to `vite.config.js`:

```javascript
export default defineConfig({
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
  },
})
```

### After Deployment

1. **Test Performance**:
   - [PageSpeed Insights](https://pagespeed.web.dev/)
   - [GTmetrix](https://gtmetrix.com/)
   - [WebPageTest](https://www.webpagetest.org/)

2. **Enable Caching**:

Add headers in your hosting platform:

```
Cache-Control: public, max-age=31536000, immutable
```

3. **CDN**:

Most platforms include CDN by default:
- Vercel Edge Network
- Netlify Edge
- Cloudflare CDN

---

## Domain Configuration

### Custom Domain on Vercel

1. Go to project settings
2. Click "Domains"
3. Add your domain
4. Update DNS records as instructed

### Custom Domain on Netlify

1. Go to "Domain settings"
2. Click "Add custom domain"
3. Follow DNS configuration steps

### SSL Certificate

Both Vercel and Netlify provide free SSL certificates automatically.

---

## Troubleshooting

### Build Fails

**Error**: Module not found

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 404 on Refresh (SPA Issue)

**Solution**: Configure redirects in hosting platform

**Vercel**: Create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

**Netlify**: Already configured in `netlify.toml`

### Images Not Loading

**Issue**: Wrong asset paths

**Solution**: 
- Use `/assets/image.png` instead of `src/assets/image.png`
- Or import images: `import logo from './assets/logo.svg'`

### Environment Variables Not Working

**Issue**: Not prefixed with `VITE_`

**Solution**: Rename to `VITE_VARIABLE_NAME`

---

## Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Test with `npm run preview`
- [ ] Optimize images
- [ ] Update meta tags (title, description)
- [ ] Add favicon
- [ ] Test on multiple browsers
- [ ] Check mobile responsiveness
- [ ] Verify all links work
- [ ] Test forms (if any)
- [ ] Configure custom domain
- [ ] Set up SSL
- [ ] Test performance
- [ ] Set up analytics (optional)
- [ ] Create backup of source code

---

## Post-Deployment

1. **Monitor Performance**:
   - Set up analytics (Google Analytics, Plausible, etc.)
   - Monitor Core Web Vitals

2. **SEO**:
   - Submit sitemap to Google Search Console
   - Add meta tags
   - Implement structured data

3. **Updates**:
   - Keep dependencies updated
   - Regular security audits

---

## Getting Help

- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Netlify Docs: [docs.netlify.com](https://docs.netlify.com)
- GitHub Pages: [pages.github.com](https://pages.github.com)
- Contact support: vigneshwaran7797@gmail.com

---

**Happy Deploying!** 🚀
