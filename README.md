# Shopping Cart WebApp

A modern, fully functional shopping cart application built with **React**, **TypeScript**, and **Vite**, featuring dynamic CSS styling and JSON-based product data.

## Features

✨ **Key Features:**
- 🛒 Add/remove products to/from cart
- 📊 Real-time cart summary with tax calculation
- 💾 Persistent cart storage using localStorage
- 🎨 Responsive design with dynamic CSS
- 📱 Mobile-friendly interface
- 🔍 Product categories and filtering
- ✅ Order checkout with success confirmation
- 📦 TypeScript for type safety
- ⚡ Lightning-fast development with Vite

## Project Structure

```
shopping-cart/
├── src/
│   ├── components/
│   │   ├── Cart.tsx              # Shopping cart display
│   │   ├── CartItem.tsx          # Individual cart item
│   │   ├── CheckoutSuccessModal.tsx  # Success modal
│   │   ├── Header.tsx            # App header
│   │   └── ProductList.tsx       # Products grid
│   ├── data/
│   │   └── products.json         # Product data
│   ├── styles/
│   │   └── dynamic.css           # Dynamic styling
│   ├── utils/
│   │   └── storage.ts            # localStorage utilities
│   ├── App.tsx                   # Main app component
│   ├── types.ts                  # TypeScript interfaces
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
└── vite.config.ts                # Vite configuration
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Navigate to the project directory:
```bash
cd shopping-cart
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Build

Create an optimized production build:
```bash
npm run build
```

## Preview Build

Preview the production build locally:
```bash
npm run preview
```

## How It Works

### Products
- Products are stored in `src/data/products.json`
- Each product includes: id, name, price, description, and category
- Easily add more products by editing the JSON file

### Cart Management
- Cart data is persisted to browser's localStorage
- When you add items, they're automatically saved
- Cart persists across browser sessions
- Tax is calculated at 10% of subtotal

### Order Processing
- Click "Checkout" to complete an order
- Order details are logged to console (in production, send to backend)
- Order includes: items, subtotal, tax, and total
- Success modal displays order confirmation

### Dynamic CSS
- CSS variables for easy theming
- Responsive grid layout
- Smooth animations and transitions
- Mobile-first responsive design

## Key Components

### `ProductList`
Displays all available products in a responsive grid with add-to-cart functionality.

### `Cart`
Shows cart items with quantity controls and calculates totals with tax.

### `CartItem`
Individual cart item with quantity adjustment and remove button.

### `CheckoutSuccessModal`
Modal that displays after successful checkout with order summary.

### `Header`
App header showing cart item count.

## TypeScript Types

```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
}

interface CartItem extends Product {
  quantity: number;
}
```

## Storage

The app uses localStorage to persist cart data under the key `shopping_cart`. You can manually clear the cart from browser DevTools:

```javascript
localStorage.removeItem('shopping_cart');
```

## Customization

### Add More Products
Edit `src/data/products.json`:
```json
{
  "id": 9,
  "name": "Your Product",
  "price": 99.99,
  "description": "Product description",
  "category": "Category"
}
```

### Change Colors
Edit CSS variables in `src/styles/dynamic.css`:
```css
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  /* ... */
}
```

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **CSS3** - Styling
- **localStorage** - Data persistence
- **JSON** - Data format

## License
MIT

## Author
Created with ❤️ using React & TypeScript
