import React from 'react';
import { Link } from 'react-router-dom';

const ConfirmationPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-20 text-center">
      <div className="bg-white p-10 border inline-block">
        <svg className="w-20 h-20 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <h1 className="text-4xl font-serif text-brown-primary mb-3">Thank You For Your Order!</h1>
        <p className="text-gray-600 mb-8">Your order has been confirmed. You'll receive a confirmation email with all the details shortly.</p>
        <Link 
          to="/"
          className="bg-brown-secondary text-white font-bold py-3 px-8 hover:bg-brown-accent transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default ConfirmationPage;