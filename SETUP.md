# Quick Setup Guide

## 🚀 Getting Started

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- And all other dependencies

### Step 2: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio.

### Step 3: Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure Overview

```
shinecoder-port/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles with Tailwind
│   ├── layout.tsx         # Root layout with ThemeProvider
│   └── page.tsx           # Home page
│
├── components/            # All React components
│   ├── layout/            # Header, Footer
│   ├── sections/          # Hero, Products, Projects, etc.
│   ├── providers/         # ThemeProvider
│   ├── theme/             # ThemeUploader component
│   └── ui/                # Reusable UI components
│
├── lib/                   # Utility functions
│   └── utils.ts           # Helper functions (cn, etc.)
│
├── public/                # Static assets
│   └── themes/            # Example theme JSON files
│
└── Configuration files:
    ├── tailwind.config.js # Tailwind with custom colors
    ├── tsconfig.json      # TypeScript config
    ├── next.config.js     # Next.js config
    └── package.json      # Dependencies
```

## 🎨 Custom Colors Available

All colors from your design are configured in `tailwind.config.js`:

- **Main Gradient**: `bg-gradient-main`, `text-gradient`
- **Blue Gradient**: `bg-gradient-blue`, `text-gradient-blue`
- **Brand Colors**: `bg-brand-primary`, `bg-brand-secondary`, `bg-brand-accent`
- **Solid Colors**: `bg-dark-navy`, `bg-linear-blue`, etc.

## 🎭 Using Theme Uploader

1. Click the "🎨 Theme Manager" button (bottom right)
2. Upload a JSON theme file (see examples in `public/themes/`)
3. Click "Apply" to use the theme

Example theme format:
```json
{
  "name": "My Theme",
  "colors": {
    "primary": "#235EAD",
    "secondary": "#8B5CF6",
    "accent": "#EC4899",
    "background": "#FFFFFF",
    "text": "#202745"
  }
}
```

## ✨ Features Included

✅ Next.js 14 with App Router  
✅ TypeScript for type safety  
✅ Tailwind CSS with custom colors  
✅ Framer Motion animations  
✅ Dark mode support  
✅ Theme uploader  
✅ Responsive design  
✅ Modular component structure  
✅ All portfolio sections  

## 🛠️ Troubleshooting

### TypeScript Errors Before Installation
If you see TypeScript errors before running `npm install`, that's normal. They will resolve after installing dependencies.

### Port Already in Use
If port 3000 is busy, Next.js will automatically use the next available port.

### Module Not Found
Make sure you've run `npm install` first.

## 📝 Next Steps

1. Customize content in component files
2. Add your own images to `public/` folder
3. Update colors in `tailwind.config.js` if needed
4. Add more sections as needed
5. Deploy to Vercel, Netlify, or your preferred platform

## 🎯 Component Usage Examples

### Using Button Component
```tsx
import { Button } from '@/components/ui/Button'

<Button variant="gradient" size="lg">
  Click Me
</Button>
```

### Using Card Component
```tsx
import { Card } from '@/components/ui/Card'

<Card hover>
  <h2>Card Title</h2>
  <p>Card content</p>
</Card>
```

### Using Animations
All components use Framer Motion. You can add more animations:
```tsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

