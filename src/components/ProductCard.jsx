import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [liked, setLiked] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ opacity: i <= Math.round(rating) ? 1 : 0.3 }}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="product-card">
      <div className="product-card-image">
        <img src={product.image} alt={product.name} loading="lazy" />

        {product.badge && (
          <div className="product-card-badge">
            <span className={`badge ${product.badge === 'Sale' ? 'badge-sale' : 'badge-primary'}`}>
              {product.badge}
            </span>
          </div>
        )}

        <button
          className={`product-card-wishlist ${liked ? 'liked' : ''}`}
          onClick={() => setLiked(!liked)}
          aria-label="Toggle wishlist"
        >
          {liked ? '❤' : '♡'}
        </button>

        <div className="product-card-overlay">
          <button onClick={() => addToCart(product)} title="Add to Cart">
            🛒
          </button>
          <Link to={`/product/${product.id}`}>
            <button title="View Details">👁</button>
          </Link>
        </div>
      </div>

      <div className="product-card-info">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-name">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="product-card-rating">
          <span className="stars">{renderStars(product.rating)}</span>
          <span>({product.reviews})</span>
        </div>
        <div className="product-card-price">
          <span className="current-price">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="original-price">${product.originalPrice.toFixed(2)}</span>
          )}
          {discount && <span className="discount">-{discount}%</span>}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
