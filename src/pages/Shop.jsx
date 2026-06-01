import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import './Shop.css';

const Shop = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('search') || '';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [minRating, setMinRating] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Update category when URL params change
  useMemo(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Price filter
    if (priceRange.min) {
      result = result.filter((p) => p.price >= Number(priceRange.min));
    }
    if (priceRange.max) {
      result = result.filter((p) => p.price <= Number(priceRange.max));
    }

    // Rating filter
    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    return result;
  }, [activeCategory, searchQuery, priceRange, minRating, sortBy]);

  const renderStars = (count) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ opacity: i < count ? 1 : 0.3 }}>★</span>
    ));
  };

  return (
    <main className="shop-page">
      <div className="container">
        <div className="shop-header">
          <h1>
            {activeCategory === 'all'
              ? searchQuery
                ? `Search: "${searchQuery}"`
                : 'All Products'
              : categories.find((c) => c.id === activeCategory)?.name || 'Products'}
          </h1>
          <p>
            Discover premium products crafted for the modern lifestyle
          </p>
        </div>

        {/* Mobile filter toggle */}
        <button
          className="btn btn-secondary mobile-filter-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? '✕ Hide Filters' : '☰ Show Filters'}
        </button>

        <div className="shop-layout">
          {/* Sidebar */}
          <aside className={`shop-sidebar ${sidebarOpen ? 'open' : ''}`}>
            {/* Categories */}
            <div className="filter-group">
              <h3>Categories</h3>
              <div
                className={`filter-option ${activeCategory === 'all' ? 'active' : ''}`}
                onClick={() => setActiveCategory('all')}
              >
                <span className="filter-icon">🏷</span>
                All Products
                <span className="filter-count">{products.length}</span>
              </div>
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className={`filter-option ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span className="filter-icon">{cat.icon}</span>
                  {cat.name}
                  <span className="filter-count">
                    {products.filter((p) => p.category === cat.id).length}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Range */}
            <div className="filter-group">
              <h3>Price Range</h3>
              <div className="price-range">
                <div className="price-inputs">
                  <input
                    type="number"
                    placeholder="Min"
                    value={priceRange.min}
                    onChange={(e) =>
                      setPriceRange({ ...priceRange, min: e.target.value })
                    }
                  />
                  <span>—</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={priceRange.max}
                    onChange={(e) =>
                      setPriceRange({ ...priceRange, max: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            {/* Rating */}
            <div className="filter-group">
              <h3>Rating</h3>
              {[4, 3, 2, 1].map((rating) => (
                <div
                  key={rating}
                  className={`rating-option ${minRating === rating ? 'active' : ''}`}
                  onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                >
                  <span className="stars">{renderStars(rating)}</span>
                  <span>& up</span>
                </div>
              ))}
            </div>

            {/* Clear Filters */}
            <button
              className="btn btn-secondary"
              style={{ width: '100%' }}
              onClick={() => {
                setActiveCategory('all');
                setPriceRange({ min: '', max: '' });
                setMinRating(0);
              }}
            >
              Clear All Filters
            </button>
          </aside>

          {/* Products Area */}
          <div>
            <div className="shop-toolbar">
              <div className="shop-result-count">
                Showing <strong>{filteredProducts.length}</strong> of{' '}
                <strong>{products.length}</strong> products
              </div>
              <div className="shop-sort">
                <label>Sort by:</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            <div className="shop-products-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="shop-no-results">
                  <div className="no-results-icon">🔍</div>
                  <h3>No products found</h3>
                  <p>Try adjusting your filters or search terms</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Shop;
