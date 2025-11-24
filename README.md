# Portfolio Taib abro Website

A modern, animated portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Modern and creative design
- ✨ Smooth animations with Framer Motion
- 📱 Fully responsive layout
- 🎯 Interactive particle background
- 🌈 Gradient effects and glass morphism
- ⚡ Fast performance with Next.js
- 🎭 Smooth scroll navigation
- 🌍 Multi-language support (EN/FR)
- 📧 Contact form with email integration (Resend)
- 🎓 Education and certifications showcase

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
portfolio/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts  # Contact form API endpoint
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── Navigation.tsx              # Navigation bar
│   ├── Hero.tsx                    # Hero section
│   ├── About.tsx                   # About section
│   ├── Experience.tsx              # Experience timeline
│   ├── EducationAndCertifications.tsx # Education & certifications
│   ├── Contact.tsx                 # Contact form
│   ├── Footer.tsx                  # Footer
│   ├── LanguageSwitcher.tsx        # Language switcher
│   └── ParticleBackground.tsx      # Animated background
├── contexts/
│   └── LanguageContext.tsx         # Language context provider
├── messages/
│   ├── en.json                     # English translations
│   └── fr.json                     # French translations
├── public/                         # Static assets
└── package.json                    # Dependencies
```

## Customization

### Update Personal Information

Edit the following files to update your personal information:

- `components/Hero.tsx` - Update name, title, and social links
- `components/About.tsx` - Update about section content
- `components/Experience.tsx` - Update work experience
- `components/EducationAndCertifications.tsx` - Update education and certifications
- `components/Contact.tsx` - Update contact information
- `messages/en.json` and `messages/fr.json` - Update translations

### Styling

The project uses Tailwind CSS. You can customize:

- Colors in `tailwind.config.js`
- Global styles in `app/globals.css`
- Component-specific styles in individual component files

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Resend** - Email service for contact form

## Environment Variables

Create a `.env.local` file in the root directory:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=your_email@example.com
```

