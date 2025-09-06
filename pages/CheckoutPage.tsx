import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';

type PaymentMethod = 'COD' | 'JazzCash' | 'Easypaisa' | 'Bank Transfer';

const CheckoutPage: React.FC = () => {
  const { cartTotal, itemCount, clearCart } = useAppContext();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you would process the order here.
    // For this simulation, we'll just clear the cart and navigate to confirmation.
    clearCart();
    navigate('/confirmation');
  };

  if (itemCount === 0) {
    // Redirect to home if cart is empty
    navigate('/');
    return null;
  }

  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-serif text-center mb-10">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Customer Info Form */}
          <div className="lg:col-span-2 p-8 border">
            <h2 className="text-2xl font-semibold mb-6">Your Delivery Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" id="name" name="name" required className="mt-1 block w-full px-3 py-2 border border-gray-300 shadow-sm focus:outline-none focus:ring-brown-accent focus:border-brown-accent" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input type="tel" id="phone" name="phone" required className="mt-1 block w-full px-3 py-2 border border-gray-300 shadow-sm focus:outline-none focus:ring-brown-accent focus:border-brown-accent" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" id="email" name="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 shadow-sm focus:outline-none focus:ring-brown-accent focus:border-brown-accent" />
              </div>
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Full Address</label>
                <textarea id="address" name="address" rows={3} required className="mt-1 block w-full px-3 py-2 border border-gray-300 shadow-sm focus:outline-none focus:ring-brown-accent focus:border-brown-accent"></textarea>
              </div>
              
              <h2 className="text-2xl font-semibold mb-4 pt-6">Payment Method</h2>
              <div className="space-y-3">
                {(['COD', 'JazzCash', 'Easypaisa', 'Bank Transfer'] as PaymentMethod[]).map(method => (
                  <div key={method} className="flex items-center p-3 border has-[:checked]:bg-cream has-[:checked]:border-brown-accent">
                    <input
                      id={method}
                      name="paymentMethod"
                      type="radio"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)}
                      className="h-4 w-4 text-brown-accent border-gray-300 focus:ring-brown-accent"
                    />
                    <label htmlFor={method} className="ml-3 block text-sm font-medium text-gray-700">{method}</label>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full bg-brown-secondary text-white font-bold py-3 hover:bg-brown-accent transition-colors text-lg"
                >
                  Place Order
                </button>
              </div>
            </form>
          </div>
          
          {/* Order Summary */}
          <div className="bg-cream p-6 border">
            <h2 className="text-2xl font-semibold border-b border-gray-300 pb-4 mb-4">Your Order</h2>
            <div className="flex justify-between mb-2 text-gray-600">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4 text-gray-600">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="flex justify-between font-bold text-xl border-t border-gray-300 pt-4 mt-4">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;