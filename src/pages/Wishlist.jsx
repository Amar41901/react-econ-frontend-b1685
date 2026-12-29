import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toggleWishlist } from '../features/wishlistSlice';
import { addToCart } from '../features/cartSlice';
import './Wishlist.css';

function Wishlist() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlist = useSelector((state) => state.wishlist);
  const email = localStorage.getItem('email');
  const items = useMemo(
    () => (email ? wishlist[email] ?? [] : []),
    [email, wishlist]
  );

  const total = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price), 0),
    [items]
  );

  const moveToCart = (product) => {
    dispatch(addToCart({ owner: email, product }));
  };

  const moveAllToCart = () => {
    items.forEach((product) => {
      if (Number(product.stock) > 0) {
        dispatch(addToCart({ owner: email, product }));
      }
    });
    navigate('/carts');
  };

  const removeFromWishlist = (product) => {
    dispatch(toggleWishlist({ owner: email, product }));
  };

  return (
    <main className="wishlist-page">
      <div className="wishlist-heading">
        <div>
          <p>Saved for later</p>
          <h1>My wishlist</h1>
        </div>
        {items.length > 0 && (
          <button type="button" onClick={moveAllToCart}>
            Move all to cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="wishlist-empty">
          <h2>Your wishlist is empty</h2>
          <Link to="/">Browse products</Link>
        </div>
      ) : (
        <div className="wishlist-layout">
          <section className="wishlist-items" aria-label="Wishlist products">
            {items.map((product) => (
              <article className="wishlist-row" key={product.id}>
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} />
                ) : (
                  <div className="wishlist-placeholder">No image</div>
                )}
                <div className="wishlist-details">
                  <p>{product.category}</p>
                  <h2>{product.name}</h2>
                  <p>{product.description || 'No description'}</p>
                  <strong>₹{Number(product.price).toFixed(2)}</strong>
                  <span>
                    {Number(product.stock) > 0
                      ? `In stock: ${product.stock}`
                      : 'Out of stock'}
                  </span>
                </div>
                <div className="wishlist-actions">
                  <button
                    type="button"
                    disabled={Number(product.stock) <= 0}
                    onClick={() => moveToCart(product)}
                  >
                    Move to cart
                  </button>
                  <button
                    type="button"
                    className="remove-wishlist-item"
                    onClick={() => removeFromWishlist(product)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside className="wishlist-summary">
            <h2>Wishlist summary</h2>
            <div>
              <span>Saved items</span>
              <strong>{items.length}</strong>
            </div>
            <div className="wishlist-total">
              <span>Estimated total</span>
              <strong>₹{total.toFixed(2)}</strong>
            </div>
            <button type="button" onClick={moveAllToCart}>
              Checkout wishlist
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Wishlist;
