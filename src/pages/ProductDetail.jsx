import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { getProductById, getRelatedProducts } from '../data/products';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const product = getProductById(id);
  const { addToCart } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <main className="product-detail">
        <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
          <h2>Product not found</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
            The product you're looking for doesn't exist.
          </p>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: '24px' }}>
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const relatedProducts = getRelatedProducts(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ opacity: i < Math.round(rating) ? 1 : 0.3 }}>★</span>
    ));
  };

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
  };

  return (
    <main className="product-detail">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="separator">/</span>
          <Link to="/shop">Shop</Link>
          <span className="separator">/</span>
          <Link to={`/shop?category=${product.category}`}>
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </Link>
          <span className="separator">/</span>
          <span className="current">{product.name}</span>
        </div>

        {/* Product Grid */}
        <div className="product-detail-grid">
          {/* Gallery */}
          <div className="product-gallery">
            <div className="product-gallery-main">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
              />
            </div>
            <div className="product-gallery-thumbs">
              {product.images.map((img, index) => (
                <div
                  key={index}
                  className={`product-gallery-thumb ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="product-info">
            {product.badge && (
              <div className="product-info-badge">
                <span className={`badge ${product.badge === 'Sale' ? 'badge-sale' : 'badge-primary'}`}>
                  {product.badge}
                </span>
              </div>
            )}

            <h1 className="product-info-title">{product.name}</h1>

            <div className="product-info-rating">
              <span className="stars">{renderStars(product.rating)}</span>
              <span className="rating-number">{product.rating}</span>
              <span className="review-count">({product.reviews} reviews)</span>
            </div>

            <div className="product-info-price">
              <span className="current">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="original">${product.originalPrice.toFixed(2)}</span>
                  <span className="save">Save {discount}%</span>
                </>
              )}
            </div>

            <p className="product-info-description">{product.description}</p>

            {/* Color Options */}
            {product.colors && (
              <div className="product-option">
                <label>Color: {selectedColor || 'Select a color'}</label>
                <div className="option-chips">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className={`option-chip ${selectedColor === color ? 'active' : ''}`}
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Options */}
            {product.sizes && (
              <div className="product-option">
                <label>Size: {selectedSize || 'Select a size'}</label>
                <div className="option-chips">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`option-chip ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="product-option">
              <label>Quantity</label>
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="product-actions">
              <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
                🛒 Add to Cart — ${(product.price * quantity).toFixed(2)}
              </button>
              <button className="btn btn-secondary btn-lg">♡</button>
            </div>

            {/* Features */}
            <div className="product-features">
              {product.features.map((feature) => (
                <div className="product-feature" key={feature}>
                  <span className="check">✓</span>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="related-section">
          <div className="container">
            <h2 className="section-title">Related Products</h2>
            <p className="section-subtitle">You might also like these</p>
            <div className="related-grid">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetail;
