import {Link} from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Navbar.css';

function Navbar() {
    const cart = useSelector((state) => state.cart);
    const wishlist = useSelector((state) => state.wishlist);
    const email = localStorage.getItem('email');
    const role = localStorage.getItem('currentUserRole');
    const items = email ? cart[email] ?? [] : [];
    const cartCount = items.reduce((count, item) => count + item.quantity, 0);
    const wishlistItems = email ? wishlist[email] ?? [] : [];
    const isCustomer = role === 'customer';
    const isAdmin = role === 'admin';
    const dashboardPath = isAdmin ? '/admin/dashboard' : '/';

    return (
        <nav>
            <Link to={dashboardPath}>Dashboard</Link>
            {isCustomer ? (
                <>
                    <Link className="cart-nav-link" to='/wishlist'>
                        Wishlist
                        {wishlistItems.length > 0 && (
                            <span className="cart-count wishlist-count">{wishlistItems.length}</span>
                        )}
                    </Link>
                    <Link className="cart-nav-link" to='/carts'>
                        Carts
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </Link>
                </>
            ) : (
                <>
                    {!role && <Link to='/login'>Log in</Link>}
                    {!role && <Link to='/signin'>Sign in</Link>}
                </>
            )}
        </nav>
    );
}

export default Navbar;