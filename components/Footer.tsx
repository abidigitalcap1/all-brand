import React from 'react';
import { Link } from 'react-router-dom';
import { SocialIcons } from './SocialIcons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-gray-300">
          
          <div>
            <h3 className="text-white font-bold text-lg mb-4 font-serif">All Brand Sale</h3>
            <p className="text-sm leading-relaxed">
              Your one-stop shop for premium, stylish, and comfortable socks for every occasion. Discover your perfect pair today.
            </p>
            <div className="mt-6">
              <SocialIcons color="text-gray-400" hoverColor="hover:text-white" />
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Shop</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/products?category=mens-socks" className="hover:text-white transition-colors">Men's Socks</Link></li>
              <li><Link to="/products?category=womens-socks" className="hover:text-white transition-colors">Women's Socks</Link></li>
              <li><Link to="/products?category=kids-socks" className="hover:text-white transition-colors">Kids' Socks</Link></li>
              <li><Link to="/products?category=sports-socks" className="hover:text-white transition-colors">Sports Socks</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Information</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="w-full bg-gray-700 text-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button type="submit" className="bg-accent text-white px-4 py-2 font-semibold hover:bg-accent-hover transition-colors">
                  Go
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} All Brand Sale. All Rights Reserved.</p>
          <div className="mt-4 sm:mt-0">
             <img src="https://cdn.shopify.com/s/files/1/0551/8333/8442/files/payment_480x.png?v=1632128148" alt="Payment methods" className="h-6"/>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;