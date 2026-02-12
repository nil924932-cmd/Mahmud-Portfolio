# Quick Start Guide

## 🚀 Launch Your Portfolio

### Option 1: Double-Click to Run (Easiest)

1. Double-click `start.bat` in the Portfolio folder
2. Your portfolio will open automatically

### Option 2: Use PowerShell Script

1. Right-click `start.ps1`
2. Select "Run with PowerShell"
3. Visit `http://localhost:3000` in your browser

### Option 3: Open Directly

1. Double-click `index.html`
2. Portfolio will open in your default browser

### Option 4: Use a Local Server (Recommended)

```powershell
# If you have Node.js installed:
npx serve

# Then open:
# http://localhost:3000
```

## 📝 What to Do Next

1. **View the Website**: Use any of the methods above
2. **Customize Content**: 
   - Edit `index.html` for text content
   - Edit `js/sections/projects.js` to add/modify projects
3. **Add Real Images**: Replace SVG placeholders in `assets/images/`
4. **Deploy**: See `DEPLOYMENT.md` for hosting options

## 🎯 Features to Explore

- **Hero Section**: Animated typewriter and floating 3D cube
- **Timeline**: Scroll to see your journey animated
- **Projects**: Filter by category, click for details
- **Skills**: Watch progress bars animate
- **AI Assistant**: Click the purple button in bottom-right corner
- **Contact**: Fill out the form (currently frontend only)

## 📚 Documentation

- `README.md` - Full documentation
- `DEPLOYMENT.md` - How to deploy online
- `DESIGN_GUIDE.md` - Design system details

## 🎨 Customization Quick Tips

### Change Colors
Edit `styles.css` line 8-20 (CSS variables)

### Update Projects
Edit `js/sections/projects.js` line 18-85

### Modify Taglines
Edit `js/sections/hero.js` line 7-13

### Add Social Links
Edit `index.html` line 283-313

---

**Enjoy your new portfolio! 🎉**
