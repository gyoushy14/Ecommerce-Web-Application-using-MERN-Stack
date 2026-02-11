import AdminLayout from '../components/AdminLayout';

const AdminDashboard = () => {
    return (
        <AdminLayout>
            <div className="dashboard">
                <h1>Admin Dashboard</h1>
                <div className="dashboard-stats">
                    <div className="stat-card">
                        <h3>Total Products</h3>
                        <p className="stat-number">0</p>
                    </div>
                    <div className="stat-card">
                        <h3>Total Users</h3>
                        <p className="stat-number">0</p>
                    </div>
                    <div className="stat-card">
                        <h3>Total Orders</h3>
                        <p className="stat-number">0</p>
                    </div>
                    <div className="stat-card">
                        <h3>Revenue</h3>
                        <p className="stat-number">$0</p>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;
