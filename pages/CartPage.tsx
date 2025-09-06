import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../App';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, itemCount } = useAppContext();

  if (itemCount === 0) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-serif mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link 
          to="/products"
          className="bg-brown-secondary text-white font-bold py-3 px-8 hover:bg-brown-accent transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-serif text-center mb-10">Your Shopping Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="hidden lg:grid grid-cols-5 gap-4 text-sm uppercase text-gray-500 font-semibold mb-4 border-b pb-4">
                <div className="col-span-2">Product</div>
                <div>Price</div>
                <div>Quantity</div>
                <div className="text-right">Total</div>
            </div>
            {cart.map(item => (
              <div key={item.product.id} className="grid grid-cols-3 lg:grid-cols-5 gap-4 items-center border-b last:border-b-0 py-4">
                <div className="col-span-3 lg:col-span-2 flex items-center">
                  <img src={item.product.imageUrl} alt={item.product.name} className="w-24 h-24 object-cover" />
                  <div className="ml-4 flex-grow">
                    <Link to={`/product/${item.product.id}`} className="font-semibold hover:text-brown-accent">{item.product.name}</Link>
                    <button onClick={() => removeFromCart(item.product.id)} className="text-xs text-gray-500 hover:text-red-600 transition-colors block mt-1">
                        Remove
                    </button>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <p className="text-gray-800">${item.product.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value))}
                    className="w-16 p-1 border text-center"
                  />
                </div>
                <div className="text-right font-semibold">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          
          {/* Order Summary */}
          <div className="bg-cream p-6 h-fit">
            <h2 className="text-2xl font-semibold border-b border-gray-300 pb-4 mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2">
              <span>Subtotal ({itemCount} items)</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-bold text-xl border-t border-gray-300 pt-4">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <Link to="/checkout">
              <button className="w-full mt-6 bg-brown-secondary text-white font-bold py-3 hover:bg-brown-accent transition-colors">
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;