# Lunaria Landing Page

A modern, bilingual (Spanish/English) landing page for the Lunaria menstrual cycle tracking app.

## Features

- 🌍 **Bilingual Support**: Spanish (primary) and English with language toggle
- 🎨 **Modern Design**: Soft, feminine aesthetics with lavender/pink color palette
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- ⚡ **Performance Optimized**: Built with Next.js 15 and optimized images
- 🎭 **Smooth Animations**: Framer Motion for delightful user experience
- 🔍 **SEO Optimized**: Complete meta tags, Open Graph, and structured data
- ♿ **Accessible**: WCAG AA compliant with semantic HTML

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter & Poppins (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
landing-page/
├── app/
│   ├── components/          # React components
│   │   ├── Hero.tsx        # Hero section
│   │   ├── Features.tsx    # Features showcase
│   │   ├── Privacy.tsx     # Privacy section
│   │   ├── Screenshots.tsx # App screenshots gallery
│   │   ├── CTA.tsx         # Call-to-action section
│   │   ├── Footer.tsx      # Footer
│   │   └── LanguageToggle.tsx # Language switcher
│   ├── layout.tsx          # Root layout with SEO
│   ├── page.tsx            # Main page
│   ├── globals.css         # Global styles
│   └── sitemap.ts          # Sitemap generation
├── lib/
│   ├── translations.ts     # Translation content
│   └── LanguageContext.tsx # Language state management
├── public/
│   ├── icon.png           # App icon
│   ├── logo.png           # Logo
│   └── store-images/      # App screenshots
│       ├── spanish/       # Spanish screenshots
│       └── english/       # English screenshots
└── package.json
```

## Sections

1. **Hero**: App introduction with download CTA
2. **Features**: 6 key features with icons and descriptions
3. **Privacy**: Privacy-first architecture explanation
4. **Screenshots**: Interactive gallery of app screenshots
5. **CTA**: Final call-to-action
6. **Footer**: Links and developer credit

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will automatically detect Next.js and deploy

### Manual Deployment

```bash
npm run build
```

The build output will be in `.next/` directory.

## Environment Variables

No environment variables required for production build.

## SEO Features

- Meta tags (title, description, keywords)
- Open Graph tags for social sharing
- Twitter Card tags
- Structured data (JSON-LD) for rich snippets
- Sitemap generation
- robots.txt
- Optimized images with Next.js Image component

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lighthouse Score: 95+ (Performance, Accessibility, Best Practices, SEO)
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.5s

## License

Private project - All rights reserved

## Author

Luis Martinez

- Email: lunaria.support@luismartinez.site
- App: [Lunaria on Google Play](https://play.google.com/store/apps/details?id=com.louislam09.lunaria)

---

Made with ❤️ for Lunaria users
