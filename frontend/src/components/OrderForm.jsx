import React, { useState } from 'react';
import axios from 'axios';

function OrderForm() {
  const [formData, setFormData] = useState({
    orderId: '',
    customerName: '',
    orderAmount: '',
    creditLimit: '',
    outstandingAmount: '',
    overdueDays: '',
    priority: 'MEDIUM'
  });
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const payload = {
        ...formData,
        orderAmount: Number(formData.orderAmount),
        creditLimit: Number(formData.creditLimit),
        outstandingAmount: Number(formData.outstandingAmount),
        overdueDays: Number(formData.overdueDays),
      };
      const response = await axios.post('http://localhost:5000/api/orders', payload);
      setResult(response.data);
      setFormData({
        orderId: '',
        customerName: '',
        orderAmount: '',
        creditLimit: '',
        outstandingAmount: '',
        overdueDays: '',
        priority: 'MEDIUM'
      });
    } catch (err) {
      console.error('Error creating order', err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(`Server Error: ${err.response.data.message}`);
      } else {
        setError('Failed to save order. Ensure backend is running on port 5000.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Create New Order</h2>
      </div>

      <div className="content-card" style={{maxWidth: '800px'}}>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Order ID</label>
              <input className="form-control" type="text" name="orderId" placeholder="e.g. ORD-1001" value={formData.orderId} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Customer Name</label>
              <input className="form-control" type="text" name="customerName" placeholder="e.g. Acme Corp" value={formData.customerName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Order Amount ($)</label>
              <input className="form-control" type="number" name="orderAmount" placeholder="0" value={formData.orderAmount} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Credit Limit ($)</label>
              <input className="form-control" type="number" name="creditLimit" placeholder="0" value={formData.creditLimit} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Outstanding Amount ($)</label>
              <input className="form-control" type="number" name="outstandingAmount" placeholder="0" value={formData.outstandingAmount} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Overdue Days</label>
              <input className="form-control" type="number" name="overdueDays" placeholder="0" value={formData.overdueDays} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select className="form-control" name="priority" value={formData.priority} onChange={handleChange}>
                <option value="HIGH">High Priority</option>
                <option value="MEDIUM">Medium Priority</option>
                <option value="LOW">Low Priority</option>
              </select>
            </div>
          </div>
          
          <div style={{marginTop: '24px'}}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Processing Order...' : 'Submit Order for Evaluation'}
            </button>
          </div>
        </form>

        {error && (
          <div style={{marginTop: '20px', padding: '15px', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '8px', borderLeft: '4px solid #ef4444'}}>
            <strong>Connection Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className={`result-card result-${result.decision.toLowerCase()}`}>
            <h3>Order Successfully Evaluated</h3>
            
            <div className="result-row">
              <strong>Decision:</strong>{' '}
              <span className={`badge ${
                result.decision === 'RELEASE' ? 'badge-green' : 
                result.decision === 'REVIEW' ? 'badge-orange' : 'badge-red'
              }`}>
                {result.decision}
              </span>
            </div>
            
            <div className="result-row">
              <strong>Status:</strong> {result.status.replace('_', ' ')}
            </div>

            <div className="result-reason">
              <strong>Reasoning:</strong><br />
              {result.reason}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderForm;
