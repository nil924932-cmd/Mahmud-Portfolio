# Deployment Guide

This guide covers multiple deployment options for your portfolio website.

## 🌐 Option 1: GitHub Pages (Free)

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click "New Repository"
3. Name it `portfolio` or `your-username.github.io`
4. Don't initialize with README (you already have one)

### Step 2: Push Your Code

Open PowerShell in your Portfolio folder and run:

```powershell
# Initialize git repository
git init

# Add all files
git add .

# Commit your code
git commit -m "Initial portfolio commit"

# Rename branch to main
git branch -M main

# Add your GitHub repository as remote (replace with your URL)
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git

# Push to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select `main` branch
4. Click **Save**
5. Your site will be live at: `https://YOUR-USERNAME.github.io/portfolio`

**Note**: It may take a few minutes for your site to go live.

---

## 🚀 Option 2: Netlify (Free, Easiest)

### Method A: Drag & Drop

1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag your entire `Portfolio` folder to the upload area
3. Your site is instantly live!
4. Netlify will give you a URL like: `random-name.netlify.app`

### Method B: From GitHub

1. Push your code to GitHub (see Option 1, Steps 1-2)
2. Go to [Netlify](https://netlify.com) and sign in
3. Click "New site from Git"
4. Select your repository
5. Click "Deploy site"

### Custom Domain (Optional)

1. In Netlify dashboard, go to **Domain settings**
2. Click "Add custom domain"
3. Follow instructions to configure your domain

---

## ⚡ Option 3: Vercel (Free)

### Method A: Vercel CLI

```powershell
# Install Vercel CLI
npm install -g vercel

# Navigate to your portfolio folder
cd C:\Users\Tc\Portfolio

# Deploy
vercel
```

Follow the prompts. Your site will be live instantly!

### Method B: GitHub Integration

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com) and sign in
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

---

## 📱 Option 4: Firebase Hosting (Free)

```powershell
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project
cd C:\Users\Tc\Portfolio
firebase init hosting

# Select or create a project
# Set public directory to current directory (.)
# Configure as single-page app: No
# Don't overwrite index.html

# Deploy
firebase deploy
```

Your site will be live at: `your-project.web.app`

---

## 🌍 Option 5: Custom Hosting (Paid)

### Popular Hosting Providers

- **Hostinger** (~$2/month)
- **Bluehost** (~$3/month)
- **SiteGround** (~$3/month)
- **NameCheap** (~$2/month)

### Deployment Steps:

1. Purchase hosting and domain
2. Access cPanel or File Manager
3. Upload all files to `public_html` or `www` directory
4. Your site will be live at your domain

---

## 🔐 Custom Domain Setup

### For GitHub Pages:

1. Buy domain from [Namecheap](https://namecheap.com) or [Google Domains](https://domains.google)
2. In your domain's DNS settings, add these records:
   ```
   Type: A
   Host: @
   Value: 185.199.108.153
   
   Type: CNAME
   Host: www
   Value: YOUR-USERNAME.github.io
   ```
3. In GitHub repo settings → Pages, add your custom domain
4. Wait 24-48 hours for DNS propagation

### For Netlify/Vercel:

These platforms provide easy custom domain setup in their dashboards with automatic SSL certificates.

---

## 📊 Analytics (Optional)

### Google Analytics

1. Go to [Google Analytics](https://analytics.google.com)
2. Create a new property
3. Get your tracking ID (G-XXXXXXXXXX)
4. Add to `index.html` before `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🔍 SEO Optimization

Before deploying, ensure:

1. ✅ All images have `alt` attributes
2. ✅ Meta descriptions are set in `index.html`
3. ✅ Page title is descriptive
4. ✅ Favicon is added
5. ✅ Sitemap.xml is generated (for larger sites)

---

## 🛠️ Troubleshooting

### Site not loading?
- Clear browser cache
- Check console for errors (F12)
- Verify all file paths are correct

### Animations not working?
- Ensure JavaScript is enabled
- Check browser compatibility
- Test on different browsers

### Images not displaying?
- Verify image paths in code
- Check image files are uploaded
- Ensure proper file permissions

---

## 📝 Post-Deployment Checklist

- [ ] Test on mobile devices
- [ ] Check all links work
- [ ] Verify contact form (if using backend)
- [ ] Test AI assistant
- [ ] Check all animations
- [ ] Test across different browsers
- [ ] Verify social media links
- [ ] Check page load speed
- [ ] Set up analytics
- [ ] Submit to search engines

---

## 🎉 You're Live!

Congratulations! Your portfolio is now live on the internet. Share your portfolio link on:

- LinkedIn
- Twitter
- GitHub profile
- Resume/CV
- Email signature

---

**Need Help?** Check the README.md for more information or reach out through the contact form on your website!
