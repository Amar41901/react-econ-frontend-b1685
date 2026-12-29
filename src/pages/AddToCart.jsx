import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
    incrementCartItem,
    decrementCartItem,
    removeFromCart,
} from '../features/cartSlice';
import './AddToCart.css';

function AddToCart() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cart = useSelector((state) => state.cart);
    const email = localStorage.getItem('email');
    const items = useMemo(
        () => (email ? cart[email] ?? [] : []),
        [cart, email]
    );

    const total = useMemo(
        () => items.reduce(
            (sum, item) => sum + Number(item.price) * Number(item.quantity),
            0
        ),
        [items]
    );

    const updateQuantity = (action, productId) => {
        dispatch(action({ owner: email, productId }));
    };

    const handlePayment = () => {
        navigate('/payment', {
            state: {
                items,
                total,
            },
        });
    };

    return (
        <main className="cart-page">
            <div className="cart-heading">
                <div>
                    <p>Shopping</p>
                    <h1>Your cart</h1>
                </div>
                <Link to="/">Continue shopping</Link>
            </div>

            {items.length === 0 ? (
                <div className="cart-empty">
                    <h2>Your cart is empty</h2>
                    <Link to="/">Browse products</Link>
                </div>
            ) : (
                <div className="cart-layout">
                    <section className="cart-items" aria-label="Cart products">
                        {items.map((item) => (
                            <article className="cart-row" key={item.id}>
                                {item.imageUrl
                                    ? <img src={item.imageUrl} alt={item.name} />
                                    : <div className="cart-placeholder">No image</div>}
                                <div className="cart-product-details">
                                    <p>{item.category}</p>
                                    <h2>{item.name}</h2>
                                    <strong>₹{Number(item.price).toFixed(2)}</strong>
                                </div>
                                <div className="cart-controls">
                                    <div className="quantity-control">
                                        <button
                                            type="button"
                                            disabled={item.quantity <= 1}
                                            onClick={() => updateQuantity(decrementCartItem, item.id)}
                                            aria-label={`Decrease ${item.name} quantity`}
                                        >
                                            -
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button
                                            type="button"
                                            disabled={item.quantity >= item.stock}
                                            onClick={() => updateQuantity(incrementCartItem, item.id)}
                                            aria-label={`Increase ${item.name} quantity`}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button
                                        type="button"
                                        className="remove-cart-item"
                                        onClick={() => dispatch(removeFromCart({
                                            owner: email,
                                            productId: item.id,
                                        }))}
                                    >
                                        Remove
                                    </button>
                                </div>
                                <strong className="cart-line-total">
                                    ₹{(Number(item.price) * item.quantity).toFixed(2)}
                                </strong>
                            </article>
                        ))}
                    </section>

                    <aside className="cart-summary">
                        <h2>Order summary</h2>
                        <div>
                            <span>Items</span>
                            <strong>{items.reduce((count, item) => count + item.quantity, 0)}</strong>
                        </div>
                        <div className="cart-total">
                            <span>Total</span>
                            <strong>₹{total.toFixed(2)}</strong>
                        </div>
                        <button type="button" onClick={handlePayment}>Make payment</button>
                    </aside>
                </div>
            )}
        </main>
    );
}

export default AddToCart;