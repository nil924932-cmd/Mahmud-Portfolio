# Tasnim Mahmud - Portfolio Website

A stunning, fully-animated portfolio website showcasing the journey and work of Tasnim Mahmud - a young AI explorer, scientist-in-training, and creative innovator.

## ✨ Features

- **Stunning Animations**: Particle effects, parallax scrolling, 3D transformations, and smooth transitions
- **Futuristic Design**: Modern glass morphism effects with purple, blue, and cyan gradient theme
- **Interactive AI Assistant**: Chat widget to answer questions about projects and work
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Project Showcase**: Filterable gallery with detailed project modals
- **Animated Timeline**: Visual journey representation with scroll animations
- **Skills Visualization**: Animated progress bars showing expertise levels
- **Contact Form**: Beautiful contact form with social media integration

## 🚀 Quick Start

### Option 1: Open Directly in Browser

1. Navigate to the `Portfolio` folder
2. Double-click `index.html` to open in your default browser

### Option 2: Use a Local Server (Recommended)

Using a local server ensures all features work correctly:

```powershell
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx serve

# Using PHP (if installed)
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📁 Project Structure

```
Portfolio/
├── index.html                 # Main HTML file
├── styles.css                 # Core design system
├── css/
│   ├── hero.css              # Hero section styles
│   ├── about.css             # About/timeline styles
│   ├── projects.css          # Projects section styles
│   ├── skills.css            # Skills section styles
│   ├── contact.css           # Contact & AI assistant styles
│   └── particles.css         # Particle effects styles
├── js/
│   ├── script.js             # Main JavaScript
│   ├── particles.js          # Particle system
│   ├── ai-assistant.js       # AI chat widget
│   └── sections/
│       ├── hero.js           # Hero animations
│       ├── timeline.js       # Timeline animations
│       ├── projects.js       # Project functionality
│       └── skills.js         # Skills animations
└── assets/
    ├── images/               # Project images
    └── qr/                   # QR code images
```

## 🎨 Customization

### Colors

Edit CSS variables in `styles.css`:

```css
:root {
  --primary-dark: #0a0e27;
  --accent-purple: #6366f1;
  --accent-cyan: #06b6d4;
  /* ... more colors */
}
```

### Content

- **Hero Section**: Edit taglines in `js/sections/hero.js`
- **About/Timeline**: Modify content in `index.html` timeline section
- **Projects**: Update project data in `js/sections/projects.js`
- **Skills**: Adjust skill percentages in `index.html` skills section

### AI Assistant

Edit the knowledge base in `js/ai-assistant.js`:

```javascript
this.knowledge = {
  about: "Your about text",
  projects: "Your projects description",
  // ... more knowledge
};
```

## 🌐 Deployment

### GitHub Pages

1. Create a new GitHub repository
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```
3. Go to Settings → Pages
4. Select `main` branch as source
5. Your site will be live at `https://yourusername.github.io/portfolio`

### Netlify

1. Drag and drop the `Portfolio` folder to [Netlify Drop](https://app.netlify.com/drop)
2. Your site is instantly live!

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the Portfolio directory
3. Follow the prompts

## 🛠️ Browser Support

- Chrome (recommended) ✅
- Firefox ✅
- Safari ✅
- Edge ✅
- Mobile browsers ✅

## 📝 Adding New Projects

Edit `js/sections/projects.js` and add to the projects array:

```javascript
{
  id: 10,
  title: 'Your Project',
  category: 'ai', // 'ai', 'creative', or 'science'
  description: 'Project description',
  tags: ['Tag1', 'Tag2'],
  image: 'assets/images/your-project.jpg'
}
```

## 🎯 Performance Tips

1. Optimize images before adding them (use WebP format)
2. Keep particle count reasonable on mobile
3. Test on various devices and browsers
4. Use browser DevTools to check performance

## 📧 Contact

Built with ❤️ by Tasnim Mahmud

---

**Note**: The AI assistant currently uses a simple keyword-based system. For more advanced AI features using the Gemini API, add your API key to `js/config.js` and implement the Gemini API integration.
