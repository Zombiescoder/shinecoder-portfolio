# Deployment Guide

## Issue: Routes Not Working (404 Errors)

If you're getting "Page Does Not Exist" errors for routes like `/business-management/dude-crm-software`, follow these steps:

## Option 1: Deploy to Root (Recommended if URLs don't include `/portfolio/`)

If your URLs are `https://shinecoder.com/business-management/dude-crm-software` (without `/portfolio/`):

1. **Update Environment Variable:**
   Create a `.env` file in the root:
   ```
   NEXT_PUBLIC_BASE_PATH=/
   ```

2. **Update next.config.js:**
   If using static export, add:
   ```javascript
   const nextConfig = {
     output: 'export',
     basePath: process.env.NEXT_PUBLIC_BASE_PATH || '/',
     // ... rest of config
   }
   ```

3. **Update .htaccess:**
   In `public/.htaccess`, make sure it's configured for root:
   ```apache
   RewriteBase /
   RewriteRule . /index.html [L]
   ```

4. **Rebuild:**
   ```bash
   npm run build
   ```

5. **Deploy:**
   Upload the `out` folder contents (or `.next` folder for server deployment) to `/public_html/` (not `/public_html/portfolio/`)

## Option 2: Deploy to `/portfolio/` Subdirectory

If your URLs should include `/portfolio/`:

1. **Update Environment Variable:**
   Create a `.env` file in the root:
   ```
   NEXT_PUBLIC_BASE_PATH=/portfolio
   ```

2. **Update next.config.js:**
   If using static export, add:
   ```javascript
   const nextConfig = {
     output: 'export',
     basePath: process.env.NEXT_PUBLIC_BASE_PATH || '/portfolio',
     // ... rest of config
   }
   ```

3. **Update .htaccess:**
   In `public/.htaccess`, make sure it's configured for subdirectory:
   ```apache
   RewriteBase /portfolio/
   RewriteRule . /portfolio/index.html [L]
   ```

4. **Rebuild:**
   ```bash
   npm run build
   ```

5. **Deploy:**
   Upload the `out` folder contents (or `.next` folder for server deployment) to `/public_html/portfolio/`

6. **Access URLs:**
   Use: `https://shinecoder.com/portfolio/business-management/dude-crm-software`

## Server Configuration (Hostinger)

Make sure your Hostinger server has:
1. **mod_rewrite enabled** - Check with your hosting provider
2. **.htaccess file** in the deployment directory
3. **All routes rewrite to index.html** - This is handled by the .htaccess file

## Testing Routes

After deployment, test these URLs:
- Home: `https://shinecoder.com/` (or `/portfolio/`)
- Dude CRM: `https://shinecoder.com/business-management/dude-crm-software` (or `/portfolio/business-management/dude-crm-software`)
- Smart Hotel: `https://shinecoder.com/business-management/hotel-management` (or `/portfolio/business-management/hotel-management`)

## Troubleshooting

1. **404 on all routes except home:**
   - Check `.htaccess` file is uploaded
   - Verify `mod_rewrite` is enabled
   - Check file permissions (644 for .htaccess)
   - For Next.js, ensure you're using static export (`output: 'export'`) or proper server configuration

2. **Assets (images, CSS, JS) not loading:**
   - Verify `NEXT_PUBLIC_BASE_PATH` matches deployment location
   - Check browser console for 404 errors
   - Ensure all files from `out` folder (static export) or `.next` folder (server deployment) are uploaded
   - For static export, make sure `basePath` in `next.config.js` matches your deployment path

3. **Routes work but show 404 page:**
   - Check Next.js `basePath` configuration matches deployment location
   - Verify routes are correctly defined in `app/` directory structure
   - For static export, ensure all pages are properly generated during build

4. **Next.js Specific Notes:**
   - Next.js App Router automatically handles routing based on `app/` directory structure
   - For static hosting, use `output: 'export'` in `next.config.js`
   - For server hosting, deploy `.next` folder and use `npm start` or configure your server to run Next.js

