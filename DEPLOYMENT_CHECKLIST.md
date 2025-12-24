# 📋 Deployment & Production Checklist

## Pre-Deployment Checklist

### Code Quality
- [ ] Run `npm run build` successfully
- [ ] No TypeScript compilation errors
- [ ] No console warnings (except 3rd party)
- [ ] All routes working correctly
- [ ] Responsive design tested on mobile

### Functionality Testing
- [ ] Product list loads with all 12 items
- [ ] Search functionality works
- [ ] All filters work (category, brand, price)
- [ ] Product detail pages load correctly
- [ ] Add to cart works from product list
- [ ] Add to cart works from product detail
- [ ] Quantity selector works on detail page
- [ ] Cart displays all items correctly
- [ ] Cart item count updates correctly
- [ ] Remove item from cart works
- [ ] Clear cart works
- [ ] Quantity update works
- [ ] Total and tax calculation correct

### Data Persistence
- [ ] Add items to cart
- [ ] Close browser completely
- [ ] Reopen app
- [ ] Cart items still present ✅

### Browser Compatibility
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Performance
- [ ] Build size < 1MB (check output)
- [ ] Page loads < 3 seconds
- [ ] No layout shifts during load
- [ ] Smooth animations
- [ ] No console errors

---

## Build Process

### Step 1: Production Build
```bash
# Remove node_modules cache
rm -rf node_modules/.vite

# Build for production
npm run build

# Expected output:
# ✔ Browser application bundle complete.
# ✔ Server application bundle complete.
```

### Step 2: Test SSR Locally
```bash
# Serve the SSR build
npm run serve:ssr:angular-store-shoping

# Open http://localhost:4200
# Test all functionality
```

### Step 3: Build Optimization
```bash
# Check bundle size
npm run build -- --stats-json

# Analyze bundle (optional)
npm install -g webpack-bundle-analyzer
webpack-bundle-analyzer dist/angular-store-shoping/stats.json
```

---

## Deployment Options

### Option 1: Vercel (Recommended for SSR)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts:
# - Link to GitHub repo
# - Select Angular preset
# - Build: npm run build
# - Output: dist/angular-store-shoping/browser
```

### Option 2: Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist/angular-store-shoping/browser

# Note: Netlify doesn't support Node SSR
# Use prerendered pages instead
```

### Option 3: Firebase Hosting
```bash
# Install Firebase CLI
npm i -g firebase-tools

# Initialize
firebase init hosting

# Deploy
firebase deploy

# In firebase.json, configure:
# {
#   "hosting": {
#     "public": "dist/angular-store-shoping/browser",
#     "ignore": ["firebase.json", "**/.*"],
#     "rewrites": [{
#       "source": "**",
#       "destination": "/index.html"
#     }]
#   }
# }
```

### Option 4: Docker (For Any Host)
```dockerfile
# Create Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 4200
CMD ["npm", "run", "serve:ssr:angular-store-shoping"]
```

```bash
# Build & run
docker build -t electronics-shop .
docker run -p 4200:4200 electronics-shop
```

---

## Environment Configuration

### Create .env.production
```bash
# .env.production
NG_APP_API_URL=https://api.example.com
NG_APP_ENV=production
NG_APP_VERSION=1.0.0
```

### Use in Component
```typescript
import { environment } from '../environments/environment';

apiUrl = environment.apiUrl;
```

---

## SEO Optimization

### Pre-rendering (Already Configured)
```typescript
// app.routes.server.ts - Home page
{
  path: '',
  renderMode: RenderMode.Prerender
}

// Pre-renders as static HTML
// Helps with SEO significantly
```

### Meta Tags (Add to main.ts)
```typescript
import { provideClientHydration } from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [
    provideClientHydration(),
    // ... other providers
  ]
});
```

### Structured Data
```html
<!-- In index.html -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "ElectroShop",
  "url": "https://electroshop.com"
}
</script>
```

---

## Performance Monitoring

### Lighthouse Audit
```bash
# In Chrome DevTools:
# 1. Open DevTools (F12)
# 2. Go to Lighthouse tab
# 3. Click "Analyze page load"
# 4. View report

# Target scores:
# Performance: > 90
# Accessibility: > 90
# Best Practices: > 90
# SEO: > 90
```

### Core Web Vitals
```
Largest Contentful Paint (LCP): < 2.5s ✅
First Input Delay (FID): < 100ms ✅
Cumulative Layout Shift (CLS): < 0.1 ✅
```

---

## Security Checklist

### Security Headers
```bash
# Add to deployment config (Vercel, Netlify, etc.)

X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000
Content-Security-Policy: default-src 'self' https:
```

### HTTPS
- [ ] Enable HTTPS (required for all modern deployments)
- [ ] Use certificate from Let's Encrypt or provider
- [ ] Redirect HTTP to HTTPS

### Code Security
- [ ] No sensitive data in code
- [ ] No API keys in repository
- [ ] Environment variables for secrets
- [ ] Angular security updates current

---

## Monitoring & Analytics

### Google Analytics
```typescript
// Add to main.ts
import { provideRouter } from '@angular/router';
import { Router, NavigationEnd } from '@angular/router';

// Add tracking code
declare let gtag: Function;

router.events.pipe(
  filter(event => event instanceof NavigationEnd)
).subscribe((event: any) => {
  gtag('config', 'GA_MEASUREMENT_ID', {
    'page_path': event.urlAfterRedirects
  });
});
```

### Error Tracking (Sentry)
```typescript
import * as Sentry from "@sentry/angular";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production"
});
```

---

## Backup & Recovery

### Version Control
```bash
# Make sure everything is committed
git status
git add .
git commit -m "Production release v1.0.0"
git push origin main

# Tag release
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

### Database Backup (if using backend)
```bash
# Backup MongoDB
mongodump --uri "mongodb+srv://..." --out backup/

# Backup PostgreSQL
pg_dump dbname > backup.sql
```

---

## Rollback Plan

### If deployment fails:
```bash
# Revert to previous version
git revert HEAD
git push origin main

# Or restore from backup
git checkout v1.0.0
npm install
npm run build
```

---

## Post-Deployment

### Immediate Checks
- [ ] Site loads on desktop
- [ ] Site loads on mobile
- [ ] All pages accessible
- [ ] Cart functionality works
- [ ] Images load correctly
- [ ] No console errors

### 24-Hour Checks
- [ ] Monitor error logs
- [ ] Check analytics
- [ ] Verify SEO indexing
- [ ] Test on different devices
- [ ] Load testing (optional)

### Weekly Checks
- [ ] Security vulnerabilities scan
- [ ] Performance metrics review
- [ ] User feedback monitoring
- [ ] Error rate monitoring

---

## Maintenance Tasks

### Regular Maintenance
```bash
# Weekly
npm outdated  # Check for updates
npm audit     # Security audit

# Monthly
npm update    # Update packages
npm run build # Test build
```

### Update Dependencies
```bash
# Check outdated packages
npm outdated

# Update Angular
ng update @angular/core @angular/cli

# Update others
npm update

# Test everything
npm run build
npm run serve:ssr:angular-store-shoping
```

---

## Scaling Considerations

### Database
- Move from in-memory to real database
- Implement caching layer (Redis)
- Add database indexing

### Backend API
- Implement proper REST endpoints
- Add authentication (JWT)
- Rate limiting
- Error handling

### Frontend
- Code splitting by route
- Lazy loading
- Image optimization
- Compression

### Infrastructure
- CDN for static assets
- Load balancing
- Auto-scaling
- Database replication

---

## Common Issues & Solutions

### Issue: Cart data lost on refresh
**Solution:** Verify localStorage is working
```javascript
// In browser console
localStorage.setItem('test', 'value');
localStorage.getItem('test');
```

### Issue: SSR takes too long
**Solution:** Reduce prerender routes or optimize rendering

### Issue: Images not loading
**Solution:** Verify image URLs and CORS headers

### Issue: High bundle size
**Solution:** Check for unused dependencies
```bash
npm install -g depcheck
depcheck
```

---

## Useful Commands Reference

```bash
# Development
npm run start              # Dev server
npm run build             # Production build
npm run watch             # Watch build

# Testing
npm run test              # Unit tests
npm run test:coverage     # Coverage report

# Production
npm run build             # Build
npm run serve:ssr:*       # Serve SSR
npm run lint              # Lint code

# Analysis
npm run build -- --stats  # Bundle stats
```

---

## Success Metrics

After deployment, track:

| Metric | Target | How to Check |
|--------|--------|-------------|
| Lighthouse Score | > 90 | Chrome DevTools |
| Page Load Time | < 3s | DevTools Network |
| Error Rate | < 0.1% | Analytics/Sentry |
| Cart Success | > 95% | Analytics funnel |
| Mobile UX | > 90 | Google Mobile-Friendly |
| Uptime | > 99.9% | Uptime monitoring |

---

## Support Resources

- [Angular Docs](https://angular.io)
- [Vercel Deployment](https://vercel.com/docs/frameworks/angular)
- [Firebase Hosting](https://firebase.google.com/docs/hosting)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

---

## Final Checklist Before Launch

```
PRE-LAUNCH
☐ All features tested
☐ No errors in console
☐ Responsive on mobile
☐ Cart persists data
☐ Performance acceptable
☐ Security headers set
☐ Analytics configured
☐ Error tracking setup

DEPLOYMENT
☐ Build successful
☐ All checks passed
☐ Environment variables set
☐ Backups created
☐ Rollback plan ready

POST-LAUNCH
☐ Site loads correctly
☐ All pages accessible
☐ Monitor logs for errors
☐ Check analytics
☐ Gather user feedback
```

---

**Your app is production-ready! 🚀**
