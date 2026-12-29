import {Link} from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Navbar.css';

function Navbar() {
    const cart = useSelector((state) => state.cart);
    const email = localStorage.getItem('email');
    const items = email ? cart[email] ?? [] : [];
    const cartCount = items.reduce((count, item) => count + item.quantity, 0);

    return (
        <nav>
            <Link to='/'>Dashboard</Link>
            <Link to='/login'>Log in</Link>
            <Link className="cart-nav-link" to='/carts'>
                Carts
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </Link>
            <Link to='/signin'>Sign in</Link>
        </nav>
    );
}

export default Navbar;