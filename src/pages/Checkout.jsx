import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const shipping = cartTotal > 100 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <main className="checkout-page">
        <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
          <h2>Your cart is empty</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px', marginBottom: '24px' }}>
            Add some products before checking out.
          </p>
          <Link to="/shop" className="btn btn-primary btn-lg">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  if (orderPlaced) {
    return (
      <main className="checkout-page">
        <div className="container">
          <div className="checkout-success animate-fade-in">
            <div className="success-icon">🎉</div>
            <h2>Order Confirmed!</h2>
            <p>
              Thank you for your purchase. We've sent a confirmation email
              with your order details.
            </p>
            <div className="order-number">
              #LXS-{Math.random().toString(36).substr(2, 8).toUpperCase()}
            </div>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <Link to="/shop" className="btn btn-primary btn-lg">
                Continue Shopping
              </Link>
              <Link to="/" className="btn btn-secondary btn-lg">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>

        {/* Steps */}
        <div className="checkout-steps">
          <div className={`checkout-step ${step >= 1 ? (step > 1 ? 'completed' : 'active') : ''}`}>
            <span className="step-number">{step > 1 ? '✓' : '1'}</span>
            Shipping
          </div>
          <div className="step-connector"></div>
          <div className={`checkout-step ${step >= 2 ? (step > 2 ? 'completed' : 'active') : ''}`}>
            <span className="step-number">{step > 2 ? '✓' : '2'}</span>
            Payment
          </div>
          <div className="step-connector"></div>
          <div className={`checkout-step ${step >= 3 ? 'active' : ''}`}>
            <span className="step-number">3</span>
            Review
          </div>
        </div>

        <div className="checkout-layout">
          {/* Form */}
          <div className="checkout-form">
            {step === 1 && (
              <div className="form-section animate-fade-in">
                <h2>📦 Shipping Information</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                    />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group full-width">
                    <label>Street Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="123 Main Street, Apt 4"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="New York"
                    />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="NY"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>ZIP Code</label>
                    <input
                      type="text"
                      name="zip"
                      value={formData.zip}
                      onChange={handleChange}
                      placeholder="10001"
                    />
                  </div>
                  <div className="form-group">
                    <label>Country</label>
                    <select name="country" value={formData.country} onChange={handleChange}>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AU">Australia</option>
                    </select>
                  </div>
                </div>
                <div className="checkout-buttons">
                  <Link to="/shop" className="btn btn-secondary btn-lg">
                    ← Back to Shop
                  </Link>
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={() => setStep(2)}
                  >
                    Continue to Payment →
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-section animate-fade-in">
                <h2>💳 Payment Details</h2>
                <div className="form-row">
                  <div className="form-group full-width">
                    <label>Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      placeholder="4242 4242 4242 4242"
                      maxLength={19}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group full-width">
                    <label>Name on Card</label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleChange}
                      placeholder="John Doe"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      placeholder="123"
                      maxLength={4}
                    />
                  </div>
                </div>
                <div className="checkout-buttons">
                  <button
                    className="btn btn-secondary btn-lg"
                    onClick={() => setStep(1)}
                  >
                    ← Back
                  </button>
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={() => setStep(3)}
                  >
                    Review Order →
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="form-section animate-fade-in">
                <h2>📋 Review Your Order</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{
                    padding: '16px',
                    background: 'var(--bg-glass)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                  }}>
                    <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)', marginBottom: '4px' }}>
                      Shipping to
                    </div>
                    <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>
                      {formData.firstName} {formData.lastName}
                    </div>
                    <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)' }}>
                      {formData.address}, {formData.city}, {formData.state} {formData.zip}
                    </div>
                  </div>
                  <div style={{
                    padding: '16px',
                    background: 'var(--bg-glass)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                  }}>
                    <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)', marginBottom: '4px' }}>
                      Payment method
                    </div>
                    <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>
                      Card ending in {formData.cardNumber.slice(-4) || '****'}
                    </div>
                  </div>
                </div>
                <div className="checkout-buttons">
                  <button
                    className="btn btn-secondary btn-lg"
                    onClick={() => setStep(2)}
                  >
                    ← Back
                  </button>
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handlePlaceOrder}
                  >
                    🎉 Place Order — ${total.toFixed(2)}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h2>Order Summary</h2>
            <div className="summary-items">
              {cart.map((item, index) => (
                <div className="summary-item" key={index}>
                  <div className="summary-item-image">
                    <img src={item.image} alt={item.name} />
                    <span className="summary-item-qty">{item.quantity}</span>
                  </div>
                  <span className="summary-item-name">{item.name}</span>
                  <span className="summary-item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="summary-totals">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'free' : ''}>
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
