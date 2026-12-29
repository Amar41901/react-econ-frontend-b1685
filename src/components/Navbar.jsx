import {Link} from 'react-router-dom';
import './Navbar.css';

function Navbar(props) {
    return (
        <nav>
            <Link to='/'>Dashboard</Link>
            <Link to='/login'>Log in</Link>
            <Link to='/carts'>Carts</Link>
            <Link to='/signin'>Sign in</Link>
        </nav>
    );
}

export default Navbar;