import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Edit Modal State
  const [editingOrder, setEditingOrder] = useState(null);
  const [editForm, setEditForm] = useState({ decision: '', status: '', reason: '' });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders');
      setOrders(res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to connect to the backend server. Please ensure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await axios.delete(`http://localhost:5000/api/orders/${id}`);
        fetchOrders();
      } catch (err) {
        alert('Failed to delete order');
      }
    }
  };

  const openEditModal = (order) => {
    setEditingOrder(order);
    setEditForm({ decision: order.decision, status: order.status, reason: order.reason });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/orders/${editingOrder._id}`, editForm);
      setEditingOrder(null);
      fetchOrders();
    } catch (err) {
      alert('Failed to update order');
    }
  };

  if (loading) {
    return (
      <div className="page-header" style={{textAlign: 'center', marginTop: '50px'}}>
        <h2 style={{color: '#64748b'}}>Loading Orders...</h2>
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
        <h2>Order Management</h2>
      </div>

      <div className="content-card">
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Credit Limit</th>
                <th>Outstanding</th>
                <th>Overdue</th>
                <th>Decision</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id}>
                  <td style={{fontWeight: 600}}>{order.orderId}</td>
                  <td>{order.customerName}</td>
                  <td>${order.orderAmount}</td>
                  <td>${order.creditLimit}</td>
                  <td>${order.outstandingAmount}</td>
                  <td>{order.overdueDays}d</td>
                  <td>
                    <span className={`badge ${
                      order.decision === 'RELEASE' ? 'badge-green' : 
                      order.decision === 'REVIEW' ? 'badge-orange' : 'badge-red'
                    }`}>
                      {order.decision}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="btn-icon" onClick={() => openEditModal(order)} title="Edit">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                      </button>
                      <button className="btn-icon" onClick={() => handleDelete(order._id)} title="Delete" style={{color: '#ef4444'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan="8" style={{textAlign: 'center', padding: '20px'}}>No orders found in database</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editingOrder && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Order: {editingOrder.orderId}</h3>
            <form onSubmit={handleEditSubmit}>
              <div className="form-group" style={{marginBottom: '15px'}}>
                <label>Decision</label>
                <select className="form-control" value={editForm.decision} onChange={e => setEditForm({...editForm, decision: e.target.value})}>
                  <option value="RELEASE">RELEASE</option>
                  <option value="REVIEW">REVIEW</option>
                  <option value="HOLD">HOLD</option>
                </select>
              </div>
              <div className="form-group" style={{marginBottom: '15px'}}>
                <label>Status</label>
                <select className="form-control" value={editForm.status} onChange={e => setEditForm({...editForm, status: e.target.value})}>
                  <option value="RELEASED">RELEASED</option>
                  <option value="UNDER_REVIEW">UNDER_REVIEW</option>
                  <option value="ON_HOLD">ON_HOLD</option>
                </select>
              </div>
              <div className="form-group" style={{marginBottom: '15px'}}>
                <label>Reason</label>
                <textarea 
                  className="form-control" 
                  rows="3" 
                  value={editForm.reason} 
                  onChange={e => setEditForm({...editForm, reason: e.target.value})}
                  required
                ></textarea>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setEditingOrder(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
