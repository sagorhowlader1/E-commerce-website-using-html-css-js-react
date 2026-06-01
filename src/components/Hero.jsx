import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <div className="hero-label">
            <span className="dot"></span>
            New Collection 2026
          </div>
          <h1 className="hero-title">
            Discover the
            <br />
            <span className="gradient-text">Future of Style</span>
          </h1>
          <p className="hero-description">
            Explore our curated collection of premium products designed for the modern lifestyle.
            From cutting-edge tech to timeless fashion — find what defines you.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn btn-primary btn-lg">
              Shop Now →
            </Link>
            <Link to="/shop?category=fashion" className="btn btn-secondary btn-lg">
              Explore Collection
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="stat-number">12K+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">500+</div>
              <div className="stat-label">Premium Products</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">99%</div>
              <div className="stat-label">Satisfaction</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-container">
            <div className="hero-image-main">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80"
                alt="Premium shopping experience"
              />
            </div>
            <div className="hero-float-card card-1">
              <div className="float-icon">🚀</div>
              <div className="float-text">Free Shipping</div>
              <div className="float-sub">Orders over $100</div>
            </div>
            <div className="hero-float-card card-2">
              <div className="float-icon">⭐</div>
              <div className="float-text">Top Rated</div>
              <div className="float-sub">4.9/5 Average</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
