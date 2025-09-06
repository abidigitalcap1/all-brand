import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../App';

const Header: React.FC = () => {
  const { itemCount } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const [isHeaderSticky, setIsHeaderSticky] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsHeaderSticky(true);
      } else {
        setIsHeaderSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [accountMenuRef]);


  const navLinks = (
    <>
      <Link to="/products" className="py-2 hover:text-accent transition-colors">SHOP</Link>
      <Link to="/products?category=womens-socks" className="py-2 hover:text-accent transition-colors">WOMEN</Link>
      <Link to="/products?category=mens-socks" className="py-2 hover:text-accent transition-colors">MEN</Link>
      <Link to="/products?category=kids-socks" className="py-2 hover:text-accent transition-colors">KIDS</Link>
    </>
  );

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-text-primary text-white text-center text-sm py-2 px-6">
        <p>FREE SHIPPING ON ALL ORDERS OVER $75</p>
      </div>
      
      {/* Main Header */}
      <header className={`bg-background text-text-primary z-50 transition-all duration-300 ${isHeaderSticky ? 'fixed top-0 left-0 right-0 shadow-md' : 'relative shadow-sm'}`}>
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            
            {/* Left Nav - Desktop */}
            <div className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-wider font-semibold">
              {navLinks}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open menu">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              </button>
            </div>
            
            {/* Centered Logo */}
            <div className="absolute left-1/2 -translate-x-1/2">
              <Link to="/" className="text-3xl font-serif tracking-wider">
                AllBrandSale
              </Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-5">
              <button aria-label="Search" className="hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
              </button>
              
              <div className="relative" ref={accountMenuRef}>
                <button onClick={() => setAccountMenuOpen(!isAccountMenuOpen)} aria-label="Account" className="hover:text-accent transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                  </svg>
                </button>
                {isAccountMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-border-color">
                    <Link
                      to="/admin/login"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4z" clipRule="evenodd" />
                      </svg>
                      Admin Panel
                    </Link>
                  </div>
                )}
              </div>
              
              <Link to="/cart" className="relative hover:text-accent transition-colors" aria-label={`Cart with ${itemCount} items`}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
                </svg>
                {itemCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                          {itemCount}
                      </span>
                  )}
              </Link>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-md transition-transform duration-300 ease-in-out ${isMenuOpen ? 'transform translate-y-0' : 'transform -translate-y-full'}`}
          style={{ visibility: isMenuOpen ? 'visible' : 'hidden' }}
        >
          <div className="flex flex-col space-y-4 text-sm uppercase tracking-wider items-center py-6">
            {navLinks}
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;