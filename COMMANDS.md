# 🎯 Quick Commands Reference Card

## Essential Commands

### 🚀 Getting Started
```bash
# 1. Navigate to project
cd "path/to/New folder"

# 2. Install dependencies (run once)
npm install

# 3. Start development server
npm run dev

# Your app opens at http://localhost:5173
```

### 🏗️ Building & Deployment
```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Output: dist/ folder (ready to deploy)
```

### 🔄 Maintenance
```bash
# Update dependencies
npm update

# Check for security issues
npm audit

# Fix security issues
npm audit fix

# Clear npm cache
npm cache clean --force

# Reinstall everything
rm -r node_modules package-lock.json
npm install
```

### 🐛 Troubleshooting
```bash
# Clear cache and reinstall
npm cache clean --force
npm install
npm run dev

# Use different port (if 5173 is busy)
npm run dev -- --port 5174

# Full reset
rm -r node_modules dist package-lock.json
npm install
npm run dev
```

---

## 📋 File Commands

### View Project Structure
```bash
# Windows - List all files
dir /s

# macOS/Linux - List all files
ls -la

# Tree view (if available)
tree
```

### File Management
```bash
# Create new file
echo "" > filename.jsx

# Delete file
rm filename.jsx

# Copy file
cp file.jsx backup.jsx

# Rename file
mv oldname.jsx newname.jsx
```

---

## 🌐 Browser Access

### Local Access
```
http://localhost:5173
```

### Mobile on Same Network
```
# Find your PC IP address:
# Windows: ipconfig
# macOS/Linux: ifconfig

# Then on phone browser:
http://192.168.x.x:5173
```

### Production URLs (After Deployment)
```
# Vercel
https://your-app.vercel.app

# Netlify
https://your-app.netlify.app

# GitHub Pages
https://username.github.io/repo-name
```

---

## 💾 Data Management

### Access Browser Storage (DevTools)
```
F12 → Application → LocalStorage → http://localhost:5173
```

### Backup Data
```javascript
// In browser console (F12):
copy(localStorage.getItem('kiranamProducts'))
// Paste into a text file
```

### Restore Data
```javascript
// In browser console (F12):
localStorage.setItem('kiranamProducts', 'paste_data_here')
location.reload()
```

### Load Sample Data
```javascript
// In browser console (F12):
// Copy entire sample array from SAMPLE_DATA.js
localStorage.setItem('kiranamProducts', JSON.stringify(sampleProducts))
location.reload()
```

### Clear All Data
```javascript
// In browser console (F12):
localStorage.clear()
location.reload()
```

---

## 📊 Useful Keyboard Shortcuts

| Action | Windows | macOS |
|--------|---------|-------|
| Open DevTools | F12 | Cmd+Option+I |
| Hard Refresh | Ctrl+Shift+R | Cmd+Shift+R |
| Open Terminal | Ctrl+` | Ctrl+` |
| Save File | Ctrl+S | Cmd+S |
| Find in File | Ctrl+F | Cmd+F |
| Open File | Ctrl+P | Cmd+P |
| New Terminal | Ctrl+Shift+` | Ctrl+Shift+` |

---

## 🔧 Node.js Commands

### Check Installation
```bash
# Check Node version
node --version

# Check npm version
npm --version

# Check Node location
which node
```

### Install/Update Node
```bash
# Download from https://nodejs.org/
# Install and restart terminal

# Update npm
npm install -g npm@latest
```

---

## 📦 Package Management

### Install Packages
```bash
# Install all from package.json
npm install

# Install specific package
npm install package-name

# Install dev dependency
npm install --save-dev package-name

# Install globally
npm install -g package-name
```

### Uninstall Packages
```bash
# Remove from project
npm uninstall package-name

# Remove globally
npm uninstall -g package-name
```

### List Packages
```bash
# List installed packages
npm list

# List global packages
npm list -g

# Check outdated packages
npm outdated
```

---

## 🐱 Git Commands (Optional)

### Initialize Git
```bash
git init
git add .
git commit -m "Initial commit"
```

### Connect to GitHub
```bash
git remote add origin https://github.com/username/repo.git
git branch -M main
git push -u origin main
```

### Regular Updates
```bash
git add .
git commit -m "Your message"
git push
```

---

## 🚀 Deployment Commands

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages
```bash
npm install --save-dev gh-pages
npm run build
npm run deploy
```

---

## 🔍 Debugging Commands

### Check Node Path
```bash
which node          # macOS/Linux
where node          # Windows
```

### Test React
```javascript
// In browser console:
React.version
```

### Check LocalStorage
```javascript
// In browser console:
localStorage
localStorage.length
localStorage.getItem('kiranamProducts')
```

### Export Products as JSON
```javascript
// In browser console:
var data = JSON.parse(localStorage.getItem('kiranamProducts'));
console.save(data, 'products.json');
```

---

## 📱 Mobile Testing

### Start Server
```bash
npm run dev
```

### Find Your IP
```bash
# Windows
ipconfig

# macOS/Linux
ifconfig
# or
hostname -I
```

### Access from Phone
```
http://YOUR_IP:5173
```

### Test Performance
```bash
# Lighthouse in Chrome
F12 → Lighthouse tab
```

---

## 🎯 Common Task Commands

| Task | Command |
|------|---------|
| Start dev server | `npm run dev` |
| Build for production | `npm run build` |
| Preview build | `npm run preview` |
| Install deps | `npm install` |
| Update deps | `npm update` |
| Check for issues | `npm audit` |
| Fix issues | `npm audit fix` |
| Clear cache | `npm cache clean --force` |

---

## 📝 VS Code Shortcuts (Optional)

| Action | Shortcut |
|--------|----------|
| Open Terminal | Ctrl+` |
| Quick Open | Ctrl+P |
| Command Palette | Ctrl+Shift+P |
| Format Document | Shift+Alt+F |
| Find & Replace | Ctrl+H |
| Go to Line | Ctrl+G |
| New File | Ctrl+N |
| Save All | Ctrl+Shift+S |

---

## 🆘 Help Commands

```bash
# Get help for any npm command
npm help <command>

# Get help for Node
node --help

# List all npm scripts
npm run
```

---

## ✅ Pre-Launch Checklist Commands

```bash
# 1. Clean install
rm -r node_modules package-lock.json
npm install

# 2. Build test
npm run build

# 3. Start dev server
npm run dev

# 4. Check browser console (F12) for errors
# 5. Test adding a product
# 6. Test search and sort
# 7. Hard refresh (Ctrl+Shift+R)
# 8. All working? ✅
```

---

## 💡 Pro Commands

### Monitor Build Size
```bash
npm run build
# Check dist/ folder size
```

### Check Code Quality
```bash
# Install ESLint (optional)
npm install --save-dev eslint
npx eslint src/
```

### Update Project Structure
```bash
# See what npm scripts are available
npm run
```

---

## 🚨 Emergency Commands

### Reset Everything
```bash
# Nuclear option - start fresh
rm -r node_modules dist package-lock.json .next
npm install
npm run dev
```

### Port Already in Use?
```bash
# Windows - Find process on port 5173
netstat -ano | findstr :5173

# Kill process
taskkill /PID <PID> /F

# Or just use different port
npm run dev -- --port 5174
```

---

## 📞 Documentation File Commands

```bash
# View README
# (Open in editor or browser)

# Quick reference
# See QUICKSTART.md

# Full setup
# See SETUP.md

# Architecture details
# See ARCHITECTURE.md

# Deployment guide
# See DEPLOYMENT.md
```

---

## 🎓 Learning Commands

```bash
# Check React version
npm list react

# Check all dependencies
npm list

# Outdated check
npm outdated

# Security audit
npm audit
```

---

## Frequently Used Command Combinations

### Fresh Start
```bash
npm install && npm run dev
```

### Build & Deploy
```bash
npm run build && vercel
```

### Clean & Rebuild
```bash
rm -r node_modules && npm install && npm run dev
```

### Full Testing
```bash
npm audit && npm run build && npm run preview
```

---

**Bookmark this page for quick reference!**

For more details, see:
- QUICKSTART.md (setup help)
- README.md (feature reference)
- ARCHITECTURE.md (code details)

---

Last Updated: May 13, 2026
Ready to Use: YES ✅
