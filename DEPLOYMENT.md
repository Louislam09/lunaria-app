# Deployment Guide for Lunaria Landing Page

## Prerequisites

- GitHub account
- Vercel account (sign up at [vercel.com](https://vercel.com))
- Git installed locally

## Step 1: Prepare Repository

1. Initialize git repository (if not already done):

```bash
cd landing-page
git init
```

2. Add all files:

```bash
git add .
git commit -m "Initial commit: Lunaria landing page"
```

3. Create a new repository on GitHub:
   - Go to [github.com/new](https://github.com/new)
   - Name: `lunaria-landing`
   - Visibility: Public or Private
   - Don't initialize with README (we already have one)

4. Push to GitHub:

```bash
git remote add origin https://github.com/YOUR_USERNAME/lunaria-landing.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Using Vercel Dashboard (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new)

2. Import your GitHub repository:
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Import"

3. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (or leave default)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `.next` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

4. Click "Deploy"

5. Wait for deployment to complete (usually 2-3 minutes)

6. Your site will be live at: `https://your-project-name.vercel.app`

### Option B: Using Vercel CLI

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Login to Vercel:

```bash
vercel login
```

3. Deploy:

```bash
cd landing-page
vercel
```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - What's your project's name? `lunaria-landing`
   - In which directory is your code located? `./`

5. For production deployment:

```bash
vercel --prod
```

## Step 3: Configure Custom Domain (Optional)

1. In Vercel Dashboard:
   - Go to your project
   - Click "Settings" → "Domains"
   - Add your custom domain (e.g., `lunaria.app`)

2. Configure DNS:
   - Add CNAME record pointing to `cname.vercel-dns.com`
   - Or add A record pointing to Vercel's IP

3. Wait for DNS propagation (can take up to 48 hours)

## Step 4: Verify Deployment

1. Check your deployment URL:
   - Open the Vercel-provided URL
   - Test language toggle (ES/EN)
   - Check all sections load correctly
   - Test Google Play button links

2. Test on multiple devices:
   - Desktop (Chrome, Firefox, Safari, Edge)
   - Mobile (iOS Safari, Chrome Mobile)
   - Tablet

3. Run Lighthouse audit:
   - Open Chrome DevTools
   - Go to "Lighthouse" tab
   - Run audit for Performance, Accessibility, Best Practices, SEO
   - Aim for 90+ scores

## Step 5: Post-Deployment

### Analytics (Optional)

1. Enable Vercel Analytics:
   - Go to project settings
   - Click "Analytics"
   - Enable Web Analytics

2. Or integrate Google Analytics:
   - Add tracking code to `app/layout.tsx`

### Monitoring

1. Set up Vercel monitoring:
   - Automatic error tracking
   - Performance monitoring
   - Real-time logs

### Continuous Deployment

Vercel automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update landing page"
git push

# Vercel will automatically deploy
```

## Troubleshooting

### Build Fails

1. Check build logs in Vercel dashboard
2. Ensure all dependencies are in `package.json`
3. Test build locally: `npm run build`

### Images Not Loading

1. Ensure images are in `public/` directory
2. Check image paths in components
3. Verify Next.js Image optimization is enabled

### Styles Not Applying

1. Check Tailwind CSS configuration
2. Ensure `globals.css` is imported in `layout.tsx`
3. Clear Vercel cache and redeploy

### Performance Issues

1. Optimize images (already done with Next.js Image)
2. Enable Vercel Edge Network
3. Check bundle size: `npm run build` shows sizes

## Environment Variables

This project doesn't require environment variables for production.

If you need to add any in the future:

1. Go to Vercel Dashboard → Settings → Environment Variables
2. Add variables
3. Redeploy

## Rollback

If something goes wrong:

1. Go to Vercel Dashboard → Deployments
2. Find a previous successful deployment
3. Click "..." → "Promote to Production"

## Support

- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Next.js Docs: [nextjs.org/docs](https://nextjs.org/docs)
- Contact: lunaria.support@luismartinez.site

---

## Quick Deploy Checklist

- [ ] Code pushed to GitHub
- [ ] Project imported to Vercel
- [ ] Deployment successful
- [ ] All pages load correctly
- [ ] Language toggle works
- [ ] Google Play links work
- [ ] Mobile responsive
- [ ] Lighthouse score 90+
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled (optional)

---

**Note**: The first deployment might take longer. Subsequent deployments are much faster (usually under 1 minute).
