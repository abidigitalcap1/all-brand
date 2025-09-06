import React from 'react';
import { Link } from 'react-router-dom';
import { products, instagramImages, featuredCategories } from '../constants';
import ProductCard from '../components/ProductCard';
import HeroSlider from '../components/HeroSlider';

const HomePage: React.FC = () => {
  const bestSellerProducts = products.slice(0, 4);
  const newArrivalProducts = products.slice(4, 8);

  return (
    <div>
      {/* Hero Slider Section */}
      <HeroSlider />
      
      {/* Categories Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {featuredCategories.map((cat, index) => (
                    <Link to={`/products?category=${cat.slug}`} key={index} className="group relative overflow-hidden">
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110"/>
                        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                            <div className="text-center">
                                <h3 className="text-white text-3xl font-serif">{cat.name}</h3>
                                <span className="mt-2 inline-block text-white text-sm font-semibold uppercase tracking-wider border-b-2 border-accent pb-1">Shop Now</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      </section>

      {/* Best Seller Products */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif text-text-primary">Best Sellers</h2>
            <p className="text-text-secondary mt-2">Discover our most loved and top-selling styles.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellerProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Promo Section */}
      <section className="bg-white">
        <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img src="https://images.pexels.com/photos/18244903/pexels-photo-18244903/free-photo-of-man-in-black-suit-and-white-sneakers.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Man wearing stylish socks" />
          </div>
          <div className="text-center md:text-left">
            <p className="text-sm uppercase tracking-widest text-text-secondary mb-2">Step Up Your Game</p>
            <h2 className="text-3xl md:text-4xl font-serif text-text-primary leading-snug mb-4">Style & Comfort Combined</h2>
            <p className="text-text-secondary mb-6 max-w-md mx-auto md:mx-0">Explore the latest sock trends, discover fresh styles, or find a classic pair you'll love forever. Quality you can feel with every step.</p>
            <Link
                to="/products"
                className="inline-block bg-text-primary text-white font-semibold py-3 px-10 hover:bg-accent transition-all duration-300"
              >
                Discover More
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrival Products */}
       <section className="py-16 sm:py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif text-text-primary">New Arrivals</h2>
            <p className="text-text-secondary mt-2">Check out the latest additions to our collection.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {newArrivalProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
             <Link
                to="/products"
                className="inline-block bg-accent text-white font-semibold py-3 px-10 hover:bg-accent-hover transition-all duration-300"
              >
                View All Products
              </Link>
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-serif text-text-primary mb-4">#allbrandsale</h2>
            <p className="text-text-secondary max-w-xl mx-auto mb-10">Follow us on Instagram for style inspiration and new arrivals.</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
                {instagramImages.map(img => (
                    <a href="#" key={img.id} className="block overflow-hidden group">
                        <img src={img.src} alt={img.alt} className="w-full h-full object-cover aspect-square transition-transform duration-300 group-hover:scale-105" />
                    </a>
                ))}
            </div>
            <a href="#" className="inline-block border border-text-primary text-text-primary font-semibold py-3 px-10 hover:bg-text-primary hover:text-white transition-colors">
                @allbrandsale
            </a>
        </div>
      </section>
    </div>
  );
};

export default HomePage;