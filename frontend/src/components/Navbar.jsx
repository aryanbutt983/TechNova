import { Link, useNavigate } from 'react-router-dom';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, User, Search, LogOut, Package, Menu, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/?search=${searchTerm}`);
    } else {
      navigate('/');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar-wrapper">
      {/* Top Main Navbar */}
      <div className="navbar">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" className="navbar-brand">
            <Package className="w-8 h-8" />
            <span>TechNova</span>
          </Link>

          <form onSubmit={handleSearch} className="navbar-search">
            <Search className="w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search products, brands and categories..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>

          <div className="navbar-links">
            <Link to="/cart" className="nav-link">
              <div style={{ position: 'relative' }}>
                <ShoppingCart className="w-6 h-6" />
                {cartItemsCount > 0 && (
                  <span className="cart-badge">{cartItemsCount}</span>
                )}
              </div>
              <span>Cart</span>
            </Link>

            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link to="/admin" className="nav-link">Dashboard</Link>
                )}
                <Link to="/orders" className="nav-link">Orders</Link>
                <button onClick={handleLogout} className="nav-link btn">
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link to="/login" className="nav-link">
                <User className="w-6 h-6" />
                <span>Login / Register</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Secondary Categories Navbar */}
      <div className="navbar-secondary">
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <button className="category-menu-btn">
            <Menu className="w-5 h-5" />
            <span>All Categories</span>
          </button>
          <div className="secondary-links">
            <Link to="/?category=Electronics" className="sec-link">Electronics</Link>
            <Link to="/?category=Gaming" className="sec-link">Gaming</Link>
            <Link to="/?category=Smart Home" className="sec-link">Smart Home</Link>
            <Link to="/?category=Home" className="sec-link">Home Appliances</Link>
            <Link to="/" className="sec-link highlight">Today's Deals <ChevronDown className="w-4 h-4" style={{ display: 'inline' }} /></Link>
            <Link to="/" className="sec-link">Customer Service</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
