import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const CartPage = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        // Here we could check auth using AuthContext
        // For now, proceed to checkout placeholder
        navigate('/checkout'); // We haven't created this yet, maybe alert?
        alert('Proceeding to checkout...');
    };

    if (cartItems.length === 0) {
        return (
            <div className="cart-page container">
                <h2>Shopping Cart</h2>
                <div className="empty-cart">
                    <p>Your cart is empty.</p>
                    <Link to="/" className="btn-primary">Go Shopping</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page container">
            <h2>Shopping Cart</h2>
            <div className="cart-content">
                <div className="cart-items">
                    {cartItems.map((item) => (
                        <div key={item._id} className="cart-item">
                            <img src={item.image} alt={item.name} />
                            <div className="item-details">
                                <Link to={`/product/${item._id}`}>
                                    <h3>{item.name}</h3>
                                </Link>
                                <p>${item.price}</p>
                            </div>
                            <div className="item-actions">
                                <select
                                    value={item.qty}
                                    onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
                                >
                                    {[...Array(item.countInStock).keys()].map(x => (
                                        <option key={x + 1} value={x + 1}>{x + 1}</option>
                                    ))}
                                </select>
                                <button onClick={() => removeFromCart(item._id)} className="btn-remove">
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h3>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items</h3>
                    <p className="total-price">${cartTotal.toFixed(2)}</p>
                    <button onClick={handleCheckout} className="btn-primary btn-block">
                        Proceed to Checkout
                    </button>
                    <button onClick={clearCart} className="btn-secondary btn-block">
                        Clear Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
