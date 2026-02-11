import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';

const HomePage = () => {
    return (
        <div className="home-page">
            <section className="hero">
                <h1>Welcome to E-Shop</h1>
                <p>Best products at best prices.</p>
                <Link to="/products" className="btn-primary">Shop Now</Link>
            </section>

            <section className="featured-products">
                <h2>Featured Products</h2>
                <ProductList />
            </section>
        </div>
    );
};

export default HomePage;
