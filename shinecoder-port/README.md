# Shinecoder Portfolio - Next.js + React

A modern, feature-rich portfolio website built with Next.js 14, React, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom color palette
- **Framer Motion** for smooth animations
- **Dark Mode** support with theme switching
- **Theme Uploader** - Upload and apply custom themes via JSON
- **Responsive Design** - Mobile-first approach
- **Modular Components** - Separated component structure
- **Portfolio Sections**:
  - Hero Section with animations
  - Technologies Showcase
  - Products Grid
  - Projects Gallery
  - Client Testimonials
  - Why Choose Us

## 📦 Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Custom Colors

The project includes a custom color palette based on your design:

- **Main Gradient**: Purple to Magenta (`#8B5CF6` to `#EC4899`)
- **Blue Gradient**: Light Blue to Blue (`#60A5FA` to `#3B82F6`)
- **Brand Colors**:
  - Primary: `#235EAD`
  - Secondary: `#8B5CF6`
  - Accent: `#EC4899`
  - Dark: `#202745`

## 📁 Project Structure

```
shinecoder-port/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── layout/              # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/            # Page sections
│   │   ├── Hero.tsx
│   │   ├── Technologies.tsx
│   │   ├── Products.tsx
│   │   ├── Projects.tsx
│   │   ├── Testimonials.tsx
│   │   └── WhyChooseUs.tsx
│   ├── providers/            # Context providers
│   │   └── ThemeProvider.tsx
│   └── theme/               # Theme components
│       └── ThemeUploader.tsx
├── lib/
│   └── utils.ts             # Utility functions
└── public/                  # Static assets
```

## 🎭 Theme Management

### Upload Custom Themes

1. Click the "Theme Manager" button (bottom right)
2. Upload a JSON file with the following format:

```json
{
  "name": "My Custom Theme",
  "colors": {
    "primary": "#235EAD",
    "secondary": "#8B5CF6",
    "accent": "#EC4899",
    "background": "#FFFFFF",
    "text": "#202745"
  }
}
```

3. Click "Apply" to use the theme

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 🎯 Component Structure

All components are separated into logical folders:

- **Layout Components**: Header, Footer
- **Section Components**: Hero, Technologies, Products, Projects, Testimonials, WhyChooseUs
- **Provider Components**: ThemeProvider
- **Theme Components**: ThemeUploader

Each component is self-contained and reusable.

## 🌙 Dark Mode

Dark mode is supported throughout the application. Toggle it using the theme switcher in the header.

## 📱 Responsive Design

The website is fully responsive and works on:

- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1280px+)

## 🔧 Customization

### Adding New Colors

Edit `tailwind.config.js` to add new colors to the theme:

```javascript
colors: {
  'your-color': '#HEXCODE',
}
```

### Adding New Animations

Add custom animations in `tailwind.config.js`:

```javascript
keyframes: {
  yourAnimation: {
    '0%': { /* ... */ },
    '100%': { /* ... */ },
  },
}
```

## 📄 License

This project is private and proprietary.

## 👥 Support

For support, email info@shinecoder.com or visit our website.
