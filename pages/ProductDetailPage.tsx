import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../constants';
import { useAppContext } from '../App';
import { Link } from 'react-router-dom';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === parseInt(id || '0'));
  const { addToCart } = useAppContext();
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(product?.imageUrl || '');
  const [showGoToCart, setShowGoToCart] = useState(false);

  if (!product) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold">Product not found!</h2>
        <Link to="/products" className="mt-4 inline-block text-brown-accent hover:underline">
            &larr; Back to Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setShowGoToCart(true);
  };
  
  const allImages = [product.imageUrl, ...product.images.filter(img => img !== product.imageUrl)];
  if(mainImage === '' && allImages.length > 0) {
    setMainImage(allImages[0]);
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image Gallery */}
        <div className="flex flex-col-reverse md:flex-row gap-4">
          <div className="flex md:flex-col gap-2 justify-center">
            {allImages.map((img, index) => (
              <button key={index} onClick={() => setMainImage(img)} className={`w-20 h-20 overflow-hidden border-2 ${mainImage === img ? 'border-brown-secondary' : 'border-transparent'} transition`}>
                <img src={img} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="flex-1 bg-white">
            <img src={mainImage} alt={product.name} className="w-full h-auto object-cover aspect-[4/5]" />
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-serif text-brown-primary mb-3">{product.name}</h1>
          <p className="text-3xl font-light text-brown-secondary mb-6">${product.price.toFixed(2)}</p>
          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>
          
          <div className="flex items-center space-x-4 mb-8">
            <label htmlFor="quantity" className="font-semibold">Quantity:</label>
            <input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-20 p-2 border border-gray-300 text-center focus:ring-1 focus:ring-brown-secondary focus:border-brown-secondary"
            />
          </div>

          <div className="space-y-4">
            <button
              onClick={handleAddToCart}
              className="w-full bg-brown-secondary text-white py-3 text-lg font-semibold hover:bg-brown-accent transition-colors duration-300"
            >
              Add to Cart
            </button>
            {showGoToCart && (
              <Link
                to="/cart"
                className="block w-full text-center bg-transparent border border-brown-secondary text-brown-secondary py-3 text-lg font-semibold hover:bg-brown-secondary hover:text-white transition-colors duration-300"
              >
                Go to Cart
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;