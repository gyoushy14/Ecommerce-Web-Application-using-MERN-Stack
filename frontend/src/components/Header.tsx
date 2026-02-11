import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaUser } from 'react-icons/fa';

const Header = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();

    return (
        <header className="main-header">
            <div className="container">
                <Link to="/" className="logo">E-Shop</Link>
                <nav className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/cart" className="cart-link">
                        <FaShoppingCart /> Cart {cartCount > 0 && `(${cartCount})`}
                    </Link>
                    {user ? (
                        <div className="user-menu">
                            <span className="user-name">Hi, {user.name}</span>
                            {user.role === 'admin' && (
                                <Link to="/admin/dashboard" style={{ color: 'white' }}>Admin</Link>
                            )}
                            <button onClick={logout}>Logout</button>
                        </div>
                    ) : (
                        <Link to="/login" className="login-link">
                            <FaUser /> Login
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
