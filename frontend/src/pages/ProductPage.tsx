import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductById } from '../services/productService';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';

const ProductPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [qty, setQty] = useState(1);

    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;
            try {
                const data = await getProductById(id);
                setProduct(data);
            } catch (err: any) {
                setError(err.message || 'Error fetching product');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (product) {
            addToCart(product, qty);
            navigate('/cart');
        }
    };

    if (loading) return <div className="loader">Loading...</div>;
    if (error) return <div className="error">{error}</div>;
    if (!product) return <div className="error">Product not found</div>;

    return (
        <div className="product-page container">
            <Link to="/" className="btn-back">Go Back</Link>
            <div className="product-details">
                <img src={product.image} alt={product.name} />
                <div className="info">
                    <h2>{product.name}</h2>
                    <p className="description">{product.description}</p>
                    <p className="price">Price: ${product.price}</p>
                    <p className="status">Status: {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}</p>

                    {product.countInStock > 0 && (
                        <div className="qty-select">
                            <label>Qty:</label>
                            <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                                {[...Array(product.countInStock).keys()].map(x => (
                                    <option key={x + 1} value={x + 1}>{x + 1}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <button
                        onClick={handleAddToCart}
                        className="btn-primary"
                        disabled={product.countInStock === 0}
                    >
                        Add To Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
