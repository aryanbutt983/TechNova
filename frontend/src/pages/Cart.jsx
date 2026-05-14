import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { Trash2, Plus, Minus } from 'lucide-react';
import axios from 'axios';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, subtotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (!user) {
      navigate('/login?redirect=/cart');
      return;
    }
    try {
      const orderData = {
        items: cart.map(item => ({
          product: item.product._id,
          quantity: item.quantity,
          price: item.product.price
        })),
        total: subtotal
      };
      await axios.post('http://localhost:5000/api/orders', orderData);
      clearCart();
      navigate('/orders');
    } catch (err) {
      alert('Error placing order');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container py-8 text-center">
        <h2>Your Cart is Empty</h2>
        <Link to="/" className="btn btn-primary mt-4">Go Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h2>Shopping Cart</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem', marginTop: '2rem' }}>
        <div>
          {cart.map(item => (
            <div key={item.product._id} className="cart-item">
              <img src={item.product.imageUrl || 'https://via.placeholder.com/100'} alt={item.product.name} className="cart-item-img" />
              <div style={{ flex: 1 }}>
                <Link to={`/products/${item.product._id}`} style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>
                  {item.product.name}
                </Link>
                <p style={{ color: 'var(--primary)', fontWeight: 'bold', marginTop: '0.5rem' }}>
                  ${item.product.price.toFixed(2)}
                </p>
              </div>
              <div className="qty-control">
                <button onClick={() => updateQuantity(item.product._id, item.quantity - 1)} className="qty-btn" disabled={item.quantity <= 1}>
                  <Minus className="w-4 h-4" />
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.product._id, item.quantity + 1)} className="qty-btn" disabled={item.quantity >= item.product.stock}>
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button onClick={() => removeFromCart(item.product._id)} className="btn btn-danger" style={{ padding: '0.5rem' }}>
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <div>
          <div style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button onClick={handlePlaceOrder} className="btn btn-primary" style={{ width: '100%' }}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
