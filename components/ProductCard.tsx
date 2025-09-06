import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useAppContext } from '../App';
import { categories } from '../constants';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useAppContext();
  const category = categories.find(c => c.id === product.categoryId);

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    addToCart(product, 1);
    // Optionally, show a success toast/notification here
  };

  return (
    <div className="text-left group relative">
      <div className="overflow-hidden mb-4 bg-gray-100">
        <Link to={`/product/${product.id}`} className="block aspect-[4/5] relative">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
           <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
        </Link>
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-11/12 opacity-0 group-hover:opacity-100 group-hover:bottom-5 transition-all duration-300">
            <button
                onClick={handleQuickAdd}
                className="w-full bg-white text-text-primary text-sm font-semibold py-3 hover:bg-accent hover:text-white transition-colors duration-300 shadow-sm"
            >
                Quick Add
            </button>
        </div>
      </div>
      {category && <p className="text-xs text-text-secondary mb-1 uppercase tracking-wider">{category.name}</p>}
      <h3 className="text-base font-medium text-text-primary mb-1">
        <Link to={`/product/${product.id}`} className="hover:text-accent transition-colors">{product.name}</Link>
      </h3>
      <p className="text-base font-semibold text-text-primary">${product.price.toFixed(2)}</p>
    </div>
  );
};

export default ProductCard;