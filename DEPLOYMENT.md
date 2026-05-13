# Deployment Guide

This guide explains how to deploy the Sri Laxmi Durga Kiranam application to various platforms.

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Your app will be live at a URL like `https://your-app.vercel.app`

### Option 2: Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy using Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

   Or drag and drop the `dist` folder on https://app.netlify.com

### Option 3: GitHub Pages

1. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/kiranam-store/',  // Replace with your repo name
   })
   ```

2. **Update package.json**
   Add this line in scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```

3. **Deploy**
   ```bash
   npm install --save-dev gh-pages
   npm run deploy
   ```

### Option 4: Self-Hosted Server

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload `dist` folder** to your server using FTP or SSH

3. **Configure web server** (nginx/Apache) to serve `dist/index.html` for all routes

### Option 5: Docker

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine as builder
   WORKDIR /app
   COPY package.json .
   RUN npm install
   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=builder /app/dist /usr/share/nginx/html
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. **Build and run**
   ```bash
   docker build -t kiranam-store .
   docker run -p 80:80 kiranam-store
   ```

## 📱 Mobile App (PWA)

To make it a Progressive Web App:

1. **Update index.html**
   ```html
   <link rel="manifest" href="/manifest.json">
   <meta name="theme-color" content="#ff6b35">
   ```

2. **Create public/manifest.json**
   ```json
   {
     "name": "Sri Laxmi Durga Kiranam",
     "short_name": "Kiranam Store",
     "description": "Shop Management App",
     "start_url": "/",
     "display": "standalone",
     "theme_color": "#ff6b35",
     "background_color": "#ffffff",
     "icons": [...]
   }
   ```

3. **Add service worker** for offline support

## ⚙️ Environment Variables

Create `.env` file for production settings:

```
VITE_API_URL=https://your-api.com
VITE_STORE_NAME=Sri Laxmi Durga Kiranam
VITE_CONTACT=9440669391
```

Access in code:
```javascript
console.log(import.meta.env.VITE_STORE_NAME)
```

## 🔐 Security Considerations

1. **Use HTTPS** - All deployed apps should use HTTPS
2. **Input Sanitization** - Always validate user input
3. **Environment Variables** - Don't commit sensitive data
4. **CORS Headers** - Configure properly if using backend
5. **Content Security Policy** - Add security headers

## 📊 Performance Optimization

1. **Minification** - Done automatically by Vite
2. **Code Splitting** - Bundle optimization
3. **Image Optimization** - Compress product images
4. **Caching** - Use browser cache headers

Build output:
```bash
npm run build
# Output: dist/ folder ready for deployment
```

## 🛠️ Continuous Integration/Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 🎯 Post-Deployment Checklist

- [ ] Test on mobile devices
- [ ] Test image upload functionality
- [ ] Verify data persistence (LocalStorage)
- [ ] Check performance (lighthouse audit)
- [ ] Test on slow internet connection
- [ ] Verify all buttons and navigation work
- [ ] Test on different browsers
- [ ] Set up monitoring/analytics
- [ ] Configure email notifications for errors
- [ ] Create backup strategy

## 📞 Support for Live App

1. **Monitor errors** using Sentry or similar
2. **Track analytics** with Google Analytics
3. **Get user feedback** via forms
4. **Set up status page** for maintenance notifications

## 🔄 Updates and Maintenance

To update a live app:

1. Make changes locally
2. Test thoroughly
3. Commit to GitHub
4. Platform automatically rebuilds and deploys
5. Monitor for issues

## 💾 Data Backup

Since app uses LocalStorage:
- Users can export their data via DevTools
- Consider backend database for production
- Educate users about cache clearing

---

**Happy Deployment! 🚀**
