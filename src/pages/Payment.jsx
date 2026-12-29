import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { clearCart } from '../features/cartSlice';
import './Payment.css';

function Payment() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const email = localStorage.getItem('email');
  const cartItems = email ? cart[email] ?? [] : [];
  const [paid, setPaid] = useState(false);
  const [formData, setFormData] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  const [errors, setErrors] = useState({});

  const paymentItems = location.state?.items ?? cartItems;
  const total = useMemo(
    () => location.state?.total ?? paymentItems.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity),
      0
    ),
    [location.state, paymentItems]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    if (!formData.cardName.trim()) nextErrors.cardName = 'Name is required';
    if (formData.cardNumber.replace(/\s/g, '').length < 12) {
      nextErrors.cardNumber = 'Enter a valid demo card number';
    }
    if (!formData.expiry.trim()) nextErrors.expiry = 'Expiry is required';
    if (formData.cvv.length < 3) nextErrors.cvv = 'CVV is required';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    dispatch(clearCart({ owner: email }));
    setPaid(true);
  };

  if (paid) {
    return (
      <main className="payment-page payment-success">
        <div className="payment-success-card">
          <span aria-hidden="true">✓</span>
          <h1>Payment successful</h1>
          <p>Demo payment of ₹{total.toFixed(2)} completed.</p>
          <button type="button" onClick={() => navigate('/')}>Continue shopping</button>
        </div>
      </main>
    );
  }

  if (paymentItems.length === 0) {
    return (
      <main className="payment-page">
        <div className="payment-empty">
          <h1>No items to pay for</h1>
          <Link to="/carts">Return to cart</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="payment-page">
      <section className="payment-container">
        <form className="payment-form" onSubmit={handleSubmit} noValidate>
          <p>Demo checkout</p>
          <h1>Payment details</h1>

          <label>
            Name on card
            <input
              name="cardName"
              value={formData.cardName}
              onChange={handleChange}
              placeholder="Customer name"
            />
            {errors.cardName && <span className="payment-error">{errors.cardName}</span>}
          </label>

          <label>
            Card number
            <input
              name="cardNumber"
              inputMode="numeric"
              value={formData.cardNumber}
              onChange={handleChange}
              placeholder="4242 4242 4242 4242"
            />
            {errors.cardNumber && <span className="payment-error">{errors.cardNumber}</span>}
          </label>

          <div className="payment-form-row">
            <label>
              Expiry
              <input
                name="expiry"
                value={formData.expiry}
                onChange={handleChange}
                placeholder="MM/YY"
              />
              {errors.expiry && <span className="payment-error">{errors.expiry}</span>}
            </label>

            <label>
              CVV
              <input
                name="cvv"
                type="password"
                inputMode="numeric"
                maxLength="4"
                value={formData.cvv}
                onChange={handleChange}
                placeholder="123"
              />
              {errors.cvv && <span className="payment-error">{errors.cvv}</span>}
            </label>
          </div>

          <button type="submit">Pay ₹{total.toFixed(2)}</button>
        </form>

        <aside className="payment-summary">
          <h2>Order summary</h2>
          {paymentItems.map((item) => (
            <div className="payment-summary-row" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <strong>₹{(Number(item.price) * Number(item.quantity)).toFixed(2)}</strong>
            </div>
          ))}
          <div className="payment-summary-total">
            <span>Total</span>
            <strong>₹{total.toFixed(2)}</strong>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default Payment;
