import React, { useState, useEffect } from 'react';
// FIX: Import the 'Link' component from 'react-router-dom' to resolve 'Cannot find name 'Link'' errors.
import { useLocation, Link } from 'react-router-dom';
import { products, categories } from '../constants';
import ProductCard from '../components/ProductCard';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const ProductsPage: React.FC = () => {
  const query = useQuery();
  const location = useLocation();
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(query.get("category"));

  useEffect(() => {
    const newCategory = query.get("category");
    setSelectedCategorySlug(newCategory);
    // Scroll to top when category changes
    window.scrollTo(0, 0);
  }, [location.search, query]);

  const selectedCategory = categories.find(c => c.slug === selectedCategorySlug);

  const filteredProducts = selectedCategory
    ? products.filter(p => p.categoryId === selectedCategory.id && p.status === 'Active')
    : products.filter(p => p.status === 'Active');

  const handleCategoryClick = (slug: string | null) => {
    // This will be handled by the Link components now, but we keep the state logic
    // for direct state manipulation if needed in the future.
    setSelectedCategorySlug(slug);
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-serif text-text-primary mb-4">
          {selectedCategory ? selectedCategory.name : 'All Products'}
        </h1>
        <p className="text-center text-text-secondary max-w-2xl mx-auto">Find your perfect pair from our curated selection of high-quality socks. Comfortable, durable, and stylish options for everyone.</p>
      </div>
      
      {/* Category Filters */}
      <div className="flex justify-center flex-wrap gap-3 mb-12">
        <Link 
          to="/products"
          onClick={() => handleCategoryClick(null)}
          className={`px-5 py-2 text-sm font-semibold transition-colors uppercase tracking-wider border ${!selectedCategorySlug ? 'bg-text-primary text-white border-text-primary' : 'bg-transparent text-text-primary border-border-color hover:border-text-primary'}`}
        >
          All
        </Link>
        {categories.map(category => (
          <Link 
            key={category.id}
            to={`/products?category=${category.slug}`}
            onClick={() => handleCategoryClick(category.slug)}
            className={`px-5 py-2 text-sm font-semibold transition-colors uppercase tracking-wider border ${selectedCategorySlug === category.slug ? 'bg-text-primary text-white border-text-primary' : 'bg-transparent text-text-primary border-border-color hover:border-text-primary'}`}
          >
            {category.name}
          </Link>
        ))}
      </div>
      
      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;