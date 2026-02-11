import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { getProducts, deleteProduct } from '../services/productService';
import type { Product } from '../types';
import { Link } from 'react-router-dom';

const AdminProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await deleteProduct(id);
                setProducts(products.filter(p => p._id !== id));
            } catch (error) {
                alert('Error deleting product');
            }
        }
    };

    if (loading) return <div className="loader">Loading...</div>;

    return (
        <AdminLayout>
            <div className="admin-products">
                <div className="page-header">
                    <h1>Products Management</h1>
                    <Link to="/admin/products/create" className="btn-primary">Create Product</Link>
                </div>

                <div className="products-table">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Category</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product._id}>
                                    <td>{product._id.substring(0, 8)}...</td>
                                    <td>{product.name}</td>
                                    <td>${product.price}</td>
                                    <td>{product.category}</td>
                                    <td>{product.countInStock}</td>
                                    <td className="actions">
                                        <Link to={`/admin/products/edit/${product._id}`} className="btn-edit">
                                            Edit
                                        </Link>
                                        <button onClick={() => handleDelete(product._id)} className="btn-delete">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {products.length === 0 && (
                        <p className="no-data">No products found. Create your first product!</p>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminProducts;
