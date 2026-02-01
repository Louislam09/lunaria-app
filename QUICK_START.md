# 🚀 Quick Start Guide - Lunaria Landing Page

## 📍 You Are Here

```
c:\Users\louis\Desktop\programing\lunaria-app\landing-page\
```

## ⚡ Start Development Server

```bash
cd landing-page
npm run dev
```

**Open**: http://localhost:3000

## 🔧 Common Commands

```bash
# Development
npm run dev          # Start dev server (port 3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## 📱 Test the Landing Page

1. **Language Toggle**: Click ES/EN in top-right corner
2. **Sections**: Scroll through all 6 sections
3. **Google Play Button**: Click to verify link works
4. **Screenshots**: Swipe/scroll through app screenshots
5. **Responsive**: Resize browser to test mobile/tablet views

## 🎨 Customize Content

### Change Text

Edit: `lib/translations.ts`

### Change Colors

Edit: `tailwind.config.ts`

### Change Images

Replace files in: `public/store-images/`

### Change Components

Edit files in: `app/components/`

## 🚀 Deploy to Vercel (3 Steps)

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Lunaria landing page"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to: https://vercel.com/new
2. Click "Import Project"
3. Select your GitHub repo
4. Click "Deploy"

### Step 3: Done! 🎉

Your site is live at: `https://your-project.vercel.app`

## 📖 Documentation

- **Full README**: `README.md`
- **Deployment Guide**: `DEPLOYMENT.md`
- **Project Summary**: `PROJECT_SUMMARY.md`

## 🆘 Troubleshooting

### Port 3000 Already in Use?

```bash
# Kill the process
taskkill /F /IM node.exe

# Or use a different port
npm run dev -- -p 3001
```

### Build Errors?

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Images Not Loading?

- Check files exist in `public/` folder
- Verify file names match in components
- Try hard refresh: Ctrl+Shift+R

## 📞 Need Help?

- Email: lunaria.support@luismartinez.site
- Check: `README.md` for detailed docs

---

**That's it! You're ready to go! 🎊**
