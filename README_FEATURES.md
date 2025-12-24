# ElectroShop - Angular SSR E-Commerce Application

A modern Angular e-commerce application featuring **Server-Side Rendering (SSR)**, **Angular Signals** for state management, and **TailwindCSS** styling. Built with Angular 21 best practices and standalone components.

## 🚀 Features

### Core Features
- ✅ **Product Catalog** - Grid display with responsive design
- ✅ **Product Filtering** - By category, brand, and price range
- ✅ **Product Search** - Real-time search functionality
- ✅ **Product Details** - Complete specifications and ratings
- ✅ **Shopping Cart** - Add/remove items with quantity control
- ✅ **LocalStorage Persistence** - Cart data persists across sessions
- ✅ **Server-Side Rendering** - Pre-render product pages for better SEO
- ✅ **Responsive Design** - Mobile-first approach with TailwindCSS
- ✅ **Modern Angular Stack** - Signals, standalone components, control flow

### Product Categories
- 📱 Smartphones (iPhone, Samsung, Google Pixel)
- 💻 Laptops (MacBook Pro, Dell XPS, ThinkPad)
- 🎧 Headphones (Sony, Apple, Bose)
- 📱 Tablets (iPad Pro, Samsung Galaxy Tab, Microsoft Surface)

## 📁 Project Structure

```
src/app/
├── components/
│   ├── header/                    # Header with cart icon
│   │   └── header.component.ts
│   ├── product-list/              # Product grid with filters
│   │   ├── product-list.component.ts
│   │   ├── product-list.component.html
│   │   └── product-list.component.css
│   ├── product-detail/            # Product details page
│   │   ├── product-detail.component.ts
│   │   ├── product-detail.component.html
│   │   └── product-detail.component.css
│   └── cart/                       # Shopping cart page
│       ├── cart.component.ts
│       ├── cart.component.html
│       └── cart.component.css
├── services/
│   ├── product.service.ts         # Product management with signals
│   └── cart.service.ts            # Cart state management with signals
├── data/
│   └── products.json              # Mock product data (12 electronics)
├── app.ts                         # Root component
├── app.html                       # Root template
├── app.routes.ts                  # Application routes
├── app.routes.server.ts           # SSR render modes
└── app.css
```

## 🔧 Technologies & Dependencies

### Core Framework
- **Angular 21** - Latest Angular framework
- **Angular SSR** - Server-side rendering support
- **RxJS** - Reactive programming (via Angular)
- **TypeScript 5.9** - Type-safe development

### State Management
- **Angular Signals** - Modern reactive state management (no RxJS required)
- **Computed Signals** - Derived state computation
- **Effect** - Auto-persist cart to localStorage

### Styling
- **TailwindCSS 4.1** - Utility-first CSS framework
- **PostCSS** - CSS transformation

### Development
- **Vite** (via Angular 21) - Fast build tooling
- **Vitest** - Unit testing framework
- **Node.js 20+** - Runtime environment

## 🏃 Getting Started

### Prerequisites
- Node.js 18+ and npm 10+
- Angular CLI 21+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run start

# Open browser and navigate to
# http://localhost:4200
```

### Build & Deployment

```bash
# Development build with SSR
npm run build

# Serve SSR build locally
npm run serve:ssr:angular-store-shoping

# Production build
ng build --configuration production
```

## 📊 State Management with Signals

### ProductService
```typescript
// Manages product catalog and filtering
- allProducts: signal (read-only)
- filteredProducts: computed signal
- categories: computed signal
- brands: computed signal
- setSearchTerm(term)
- setSelectedCategory(category)
- setSelectedBrand(brand)
- setPriceRange(min, max)
- getProductById(id)
- resetFilters()
```

### CartService
```typescript
// Manages shopping cart state
- items: signal (read-only)
- itemCount: computed signal
- cartTotal: computed signal
- isEmpty: computed signal
- addToCart(product, quantity)
- removeFromCart(productId)
- updateQuantity(productId, quantity)
- clearCart()
// Auto-saves to localStorage via effect()
```

## 🛣️ Routing Configuration

```typescript
Routes:
- / → ProductListComponent (Prerender)
- /product/:id → ProductDetailComponent (Prerender)
- /cart → CartComponent (Client-side CSR)
```

### SSR Render Modes
```typescript
- Prerender: Homepage and product details pages
  → Better SEO, faster initial load
- Client: Cart page
  → Requires user interaction, localStorage access
```

## 🎨 Component Breakdown

### HeaderComponent
- Logo and branding
- Navigation links
- Cart icon with item counter
- Sticky positioning

### ProductListComponent
- **Sidebar Filters:**
  - Search by name/brand
  - Category filter (radio buttons)
  - Brand filter (dropdown)
  - Price range slider
  - Reset filters button
- **Product Grid:**
  - Responsive 3-column layout
  - Product image, name, rating
  - Price display
  - View Details & Add to Cart buttons

### ProductDetailComponent
- Full product image
- Complete specifications table
- Quantity selector with +/- buttons
- Add to Cart button (shows confirmation)
- Breadcrumb navigation

### CartComponent
- Cart items list with images
- Quantity adjustment per item
- Remove item functionality
- Clear cart button
- **Order Summary Sidebar:**
  - Subtotal calculation
  - Tax calculation (10%)
  - Free shipping
  - Total amount
  - Checkout button

## 📦 Product Data Structure

```typescript
interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  specs: Record<string, string>;
  inStock: boolean;
}
```

### Sample Product Data
12 products included (3 per category):
- **Smartphones:** iPhone 15 Pro, Samsung Galaxy S24 Ultra, Google Pixel 8 Pro
- **Laptops:** MacBook Pro M3 Max, Dell XPS 15, Lenovo ThinkPad X1
- **Headphones:** Sony WH-1000XM5, Apple AirPods Pro, Bose QuietComfort Ultra
- **Tablets:** iPad Pro 12.9", Samsung Galaxy Tab S9 Ultra, Microsoft Surface Go 3

## 🎯 Key Implementation Details

### Signals-Based State Management
```typescript
// Component usage
quantity = signal(1);
total = computed(() => this.price() * this.quantity());

// Update state
this.quantity.update(q => q + 1);

// Read in template
{{ quantity() }}
```

### LocalStorage Persistence
```typescript
// CartService auto-saves via effect()
effect(() => {
  this.saveCartToStorage(this.cartItems());
});
```

### Computed Signals for Performance
```typescript
// Auto-recalculates only when dependencies change
filteredProducts = computed(() => {
  return this.products().filter(/* filter logic */);
});
```

## 🚀 SSR Benefits

1. **Better SEO** - Pre-rendered HTML for search engines
2. **Faster Initial Load** - Static HTML served immediately
3. **Social Media Sharing** - og: meta tags in pre-rendered pages
4. **Improved Performance** - CSR for interactive cart functionality
5. **Hybrid Rendering** - Mix prerender + CSR based on needs

## 📱 Responsive Breakpoints

Using TailwindCSS responsive classes:
- **Mobile:** Default (< 640px)
- **Small:** `sm:` (640px)
- **Medium:** `md:` (768px)
- **Large:** `lg:` (1024px)
- **XL:** `xl:` (1280px)

## 🎨 Color Scheme

- **Primary:** Blue-600 (CTA buttons)
- **Success:** Green-600 (Add to cart)
- **Background:** Slate-50
- **Text:** Slate-900 (dark)
- **Borders:** Slate-200/300
- **Accents:** Yellow (ratings), Red (stock alerts)

## 📝 Environment Setup

```json
"engines": {
  "node": ">=18.0.0",
  "npm": ">=10.0.0"
}
```

## 🔄 Development Workflow

1. **Change Detection** - Signals automatically update UI
2. **No Zone.js Events** - Signals are framework-optimized
3. **Auto-import** - Component imports managed by standalone
4. **Type Safety** - Full TypeScript coverage

## 💾 Browser Storage

- **LocalStorage Key:** `electronics-shop-cart`
- **Format:** JSON serialized CartItem[]
- **Persistence:** Automatic on cart changes

## 🎯 Performance Optimizations

- ✅ Standalone components (no NgModule overhead)
- ✅ Signals (optimal change detection)
- ✅ Computed signals (smart memoization)
- ✅ Image lazy loading (can be added)
- ✅ Code splitting (route-based)
- ✅ Tailwind tree-shaking
- ✅ SSR pre-rendering

## 🚀 Deployment Checklist

- [ ] Build for production: `npm run build`
- [ ] Test SSR build locally
- [ ] Verify cart persistence works
- [ ] Check responsive design on mobile
- [ ] Test all filter combinations
- [ ] Validate product images load
- [ ] Deploy to hosting (Vercel, Netlify, etc.)

## 📚 Learning Resources

- [Angular Signals](https://angular.io/guide/signals)
- [Angular SSR Guide](https://angular.io/guide/ssr)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [Angular Standalone Components](https://angular.io/guide/standalone-components)

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ for showcasing modern Angular best practices**
