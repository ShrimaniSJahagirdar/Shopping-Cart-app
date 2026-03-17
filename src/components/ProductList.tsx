import React from 'react';
import { Product, CartItem } from '../types';
import '../styles/dynamic.css';
//This defines what the ProductList component needs to receive:
interface ProductListProps {
  products: Product[];//A list of products to display.
  onAddToCart: (product: Product) => void;//A function from the parent that adds a product to the cart.
  cart: CartItem[];//The current items already in the cart
}
//creates FC Productlist
export const ProductList: React.FC<ProductListProps> = ({ products, onAddToCart, cart }) => {
  const isInCart = (productId: number): boolean => {
    return cart.some(item => item.id === productId);//: Returns true if any cart item has the same id as the product; otherwise false.
  };

  const getQuantityInCart = (productId: number): number => {
    const item = cart.find(item => item.id === productId);
    return item?.quantity || 0;
  };

  return (
    <div className="product-list mb-4">
      <h2 className="mb-3">Available Products</h2>
      <div className="grid grid-2">
        {products.map(product => (//Loop through each product and render a card for it.
          <div key={product.id} className="card p-3">
            <h3 className="mb-2">{product.name}</h3>
            <p className="text-muted mb-2">{product.description}</p>
            <div className="flex-between mb-3">
              <span className="badge badge-primary">{product.category}</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                ${product.price.toFixed(2)}
              </span>
            </div>
            <button
              className={`btn btn-small ${isInCart(product.id) ? 'btn-success' : 'btn-primary'}`}
              onClick={() => onAddToCart(product)}
              style={{ width: '100%' }}
            >
              {isInCart(product.id)
                ? `In Cart (${getQuantityInCart(product.id)})`
                : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
