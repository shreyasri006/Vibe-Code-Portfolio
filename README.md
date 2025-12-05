# Made by Shreyas Sreenath and Yog Trivedi
# Portfolio Website


A modern, interactive portfolio website built with Next.js, Three.js, and Framer Motion.

## Features

- 🎨 **Modern Design**: Glassmorphism, 3D elements, and fluid animations
- 🚀 **Performance**: Optimized for speed with code splitting and lazy loading
- ♿ **Accessible**: WCAG AA compliant with keyboard navigation and screen reader support
- 📱 **Responsive**: Fully responsive design with mobile optimizations
- 🌓 **Dark/Light Mode**: Theme toggle with persistent preference
- 🎭 **3D Interactions**: Interactive 3D scenes using react-three-fiber
- 📊 **SEO Optimized**: Complete metadata, sitemap, and robots.txt

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **3D Graphics**: Three.js + react-three-fiber
- **Animations**: Framer Motion + GSAP
- **Styling**: Tailwind CSS
- **Type Safety**: TypeScript
- **Forms**: React Hook Form + Zod

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Add your resume PDF:
   - Place your resume PDF file in the `public/` folder as `resume.pdf`
   - Or update the path in `components/Hero.tsx` and `components/Contact.tsx`

3. (Optional) Configure environment variables:
   - Copy `.env.example` to `.env.local`
   - Update Calendly URL and other settings as needed

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Important Notes

- **Resume PDF**: Add your resume PDF to `public/resume.pdf` for the download button to work
- **Calendly Integration**: Update the Calendly URL in `components/Hero.tsx` and `components/Contact.tsx` with your actual Calendly link
- **Contact Form**: The contact form API route (`app/api/contact/route.ts`) currently logs submissions. Integrate with an email service (SendGrid, Resend, etc.) for production
- **GSAP ScrollTrigger**: Uses GSAP ScrollTrigger plugin. For commercial use, ensure you have a valid GSAP license

## Project Structure

```
├── app/                  # Next.js app directory
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Home page
│   ├── globals.css     # Global styles
│   ├── sitemap.ts      # Sitemap generation
│   └── robots.ts       # Robots.txt
├── components/          # React components
│   ├── Hero.tsx        # Hero section with 3D scene
│   ├── ExperienceTimeline.tsx
│   ├── Projects.tsx
│   ├── SkillsNetwork.tsx
│   └── ...
├── data/                # Data files
│   └── resume.ts       # Resume data structure
└── public/             # Static assets
```

## Deployment

The site is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will automatically detect Next.js and configure the build

## Customization

Edit `data/resume.ts` to update your resume content. The site will automatically reflect these changes.

## Performance

- Lighthouse Performance: Target 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Bundle Size: < 2MB initial JS

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Reduced motion support
- Focus indicators

## License

MIT

