import React, { useState, useEffect } from 'react';
import { Product, CartItem } from './types';
import { storage } from './utils/storage';
import { Header } from './components/Header';
import { ProductList } from './components/ProductList';
import { Cart } from './components/Cart';
import { CheckoutSuccessModal } from './components/CheckoutSuccessModal';
import productsData from './data/products.json';
import './styles/dynamic.css';

export const App: React.FC = () => {
  const [products] = useState<Product[]>(productsData);//stores list of products
  const [cart, setCart] = useState<CartItem[]>([]);//stores shopping cart items
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [lastOrderTotal, setLastOrderTotal] = useState(0);
  const [lastOrderItems, setLastOrderItems] = useState(0);

  // Initialize cart from localStorage
  useEffect(() => {
    const savedCart = storage.getCart();
    setCart(savedCart);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    storage.saveCart(cart);
  }, [cart]);
//this function runs whenever user clicks add to cart
  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);

      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };//Remove the item whose id equals productId.”
  //Update the quantity of a specific product in the cart.
  const handleQuantityChange = (productId: number, quantity: number) => {
    setCart(prevCart =>
      prevCart.map(item =>//Create a new array based on the old cart.
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };


  const handleClearCart = () => {
    if (confirm('Are you sure you want to clear your cart?')) {
      setCart([]);
      storage.clearCart();
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 1.1;
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    setLastOrderTotal(total);
    setLastOrderItems(itemCount);
    setShowSuccessModal(true);

    // Save order to a JSON-like structure
    const order = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      items: cart,
      subtotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      tax: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 0.1,
      total: total,
    };

    // Log order (in a real app, this would be sent to a server)
    console.log('Order placed:', order);
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    setCart([]);
    storage.clearCart();
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--light-color)' }}>
      <Header cartItemCount={cartItemCount} />

      <main className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '2rem'
        }}>
          <div>
            <ProductList
              products={products}
              onAddToCart={handleAddToCart}
              cart={cart}
            />
          </div>

          <div>
            <Cart
              items={cart}
              onRemove={handleRemoveFromCart}
              onQuantityChange={handleQuantityChange}
              onClearCart={handleClearCart}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </main>

      <CheckoutSuccessModal
        isOpen={showSuccessModal}
        total={lastOrderTotal}
        itemCount={lastOrderItems}
        onClose={handleCloseSuccessModal}
      />

      <footer style={{
        backgroundColor: 'var(--dark-color)',
        color: 'white',
        textAlign: 'center',
        padding: '2rem',
        marginTop: '2rem'
      }}>
        <p>&copy; 2024 Shopping Cart App. All rights reserved.</p>
      </footer>
    </div>
  );
};
