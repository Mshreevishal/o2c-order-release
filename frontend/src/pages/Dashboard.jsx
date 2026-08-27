import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    released: 0,
    review: 0,
    held: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders');
      const data = res.data;
      setOrders(data);
      setStats({
        total: data.length,
        released: data.filter(o => o.decision === 'RELEASE').length,
        review: data.filter(o => o.decision === 'REVIEW').length,
        held: data.filter(o => o.decision === 'HOLD').length
      });
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to connect to the backend server. Please ensure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const recentOrders = orders.slice(0, 5); // top 5 recent

  if (loading) {
    return (
      <div className="page-header" style={{textAlign: 'center', marginTop: '50px'}}>
        <h2 style={{color: '#64748b'}}>Loading Dashboard Data...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-header" style={{textAlign: 'center', marginTop: '50px'}}>
        <h2 style={{color: '#ef4444'}}>Connection Error</h2>
        <p style={{fontSize: '1.1rem', color: '#64748b'}}>{error}</p>
        <button className="btn btn-primary" onClick={() => { setLoading(true); fetchOrders(); }}>Retry Connection</button>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h2>Dashboard Overview</h2>
      </div>

      <div className="dashboard-cards">
        <div className="stat-card">
          <div className="stat-icon" style={{backgroundColor: '#64748b'}}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          </div>
          <div className="stat-info">
            <h3>Total Orders</h3>
            <div className="value">{stats.total}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{backgroundColor: '#10b981'}}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <div className="stat-info">
            <h3>Released</h3>
            <div className="value">{stats.released}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{backgroundColor: '#f59e0b'}}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          </div>
          <div className="stat-info">
            <h3>Under Review</h3>
            <div className="value">{stats.review}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{backgroundColor: '#ef4444'}}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
          </div>
          <div className="stat-info">
            <h3>On Hold</h3>
            <div className="value">{stats.held}</div>
          </div>
        </div>
      </div>

      <div className="content-card">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h3>Recent Orders</h3>
          <Link to="/orders" className="btn btn-outline" style={{padding: '6px 12px', fontSize: '0.85rem'}}>View All</Link>
        </div>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Decision</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order._id}>
                  <td>{order.orderId}</td>
                  <td>{order.customerName}</td>
                  <td>${order.orderAmount}</td>
                  <td>
                    <span className={`badge ${
                      order.decision === 'RELEASE' ? 'badge-green' : 
                      order.decision === 'REVIEW' ? 'badge-orange' : 'badge-red'
                    }`}>
                      {order.decision}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan="5" style={{textAlign: 'center', padding: '20px'}}>No recent orders.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
