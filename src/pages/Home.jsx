import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { categories, getFeaturedProducts, products } from '../data/products';
import './Home.css';

const Home = () => {
  const featuredProducts = getFeaturedProducts();

  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Categories */}
      <section className="section categories-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">
            Find exactly what you're looking for in our curated collections
          </p>
          <div className="categories-grid">
            {categories.map((cat) => (
              <Link
                to={`/shop?category=${cat.id}`}
                key={cat.id}
                className="category-card"
              >
                <div className="category-card-icon">{cat.icon}</div>
                <div className="category-card-name">{cat.name}</div>
                <div className="category-card-count">
                  {products.filter((p) => p.category === cat.id).length} Products
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle" style={{ marginBottom: 0 }}>
                Handpicked favorites our customers love
              </p>
            </div>
            <Link to="/shop" className="btn btn-secondary">
              View All →
            </Link>
          </div>
          <div className="featured-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="section">
        <div className="container">
          <div className="promo-banner">
            <div className="promo-text">
              <span className="promo-tag">🔥 Limited Time Offer</span>
              <h2>
                Summer Sale
                <br />
                Up to 40% Off
              </h2>
              <p>
                Don't miss out on our biggest sale of the season.
                Premium products at unbeatable prices.
              </p>
              <Link to="/shop" className="btn btn-primary btn-lg">
                Shop the Sale →
              </Link>
            </div>
            <div className="promo-visual">
              <img
                src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=500&q=80"
                alt="Summer sale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">New Arrivals</h2>
              <p className="section-subtitle" style={{ marginBottom: 0 }}>
                The latest additions to our collection
              </p>
            </div>
            <Link to="/shop" className="btn btn-secondary">
              View All →
            </Link>
          </div>
          <div className="featured-grid">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="section features-bar">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🚚</div>
              <div className="feature-info">
                <h4>Free Shipping</h4>
                <p>On orders over $100</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔄</div>
              <div className="feature-info">
                <h4>Easy Returns</h4>
                <p>30-day return policy</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔒</div>
              <div className="feature-info">
                <h4>Secure Payment</h4>
                <p>256-bit SSL encryption</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💬</div>
              <div className="feature-info">
                <h4>24/7 Support</h4>
                <p>Always here to help</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
