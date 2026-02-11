import { useEffect, useState } from 'react';
import type { Product } from '../types';
import { getProducts } from '../services/productService';
import { Link } from 'react-router-dom';

const ProductList = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (err: any) {
                setError(err.message || 'Error fetching products');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) return <div className="loader">Loading...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="product-list">
            {products.map((product) => (
                <div key={product._id} className="product-card">
                    <img src={product.image} alt={product.name} />
                    <div className="product-info">
                        <Link to={`/product/${product._id}`}>
                            <h3>{product.name}</h3>
                        </Link>
                        <p className="price">${product.price}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
