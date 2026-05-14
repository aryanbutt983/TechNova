import { useState, useEffect } from 'react';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { Package } from 'lucide-react';

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/orders/my');
        setOrders(data);
      } catch (err) {
        setError('Failed to fetch orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="container mt-4"><ErrorMessage>{error}</ErrorMessage></div>;

  return (
    <div className="container py-8">
      <h2>Order History</h2>
      {orders.length === 0 ? (
        <div className="text-center py-8">
          <Package className="w-16 h-16 mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div style={{ marginTop: '2rem' }}>
          {orders.map(order => (
            <div key={order._id} style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>ORDER PLACED</p>
                  <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>TOTAL</p>
                  <p>${order.total.toFixed(2)}</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>STATUS</p>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '999px', 
                    fontSize: '0.875rem',
                    fontWeight: 'bold',
                    background: order.status === 'delivered' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                    color: order.status === 'delivered' ? 'var(--success)' : 'var(--warning)'
                  }}>
                    {order.status.toUpperCase()}
                  </span>
                </div>
              </div>
              <div>
                {order.items.map(item => (
                  <div key={item._id} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <img src={item.product?.imageUrl || 'https://via.placeholder.com/50'} alt="product" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '0.5rem' }} />
                    <div>
                      <p style={{ fontWeight: 'bold' }}>{item.product?.name || 'Unknown Product'}</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
