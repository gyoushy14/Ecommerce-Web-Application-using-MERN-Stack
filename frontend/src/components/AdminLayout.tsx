import { Link } from 'react-router-dom';
import React from 'react';

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="admin-container">
            <aside className="admin-sidebar">
                <nav>
                    <h3>Admin Menu</h3>
                    <ul>
                        <li><Link to="/admin/dashboard">Dashboard</Link></li>
                        <li><Link to="/admin/products">Products</Link></li>
                        <li><Link to="/admin/users">Users</Link></li>
                        <li><Link to="/admin/orders">Orders</Link></li>
                    </ul>
                </nav>
            </aside>
            <main className="admin-content">
                {children}
            </main>
        </div>
    );
};
export default AdminLayout;
