import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiLogOut, FiSettings } from 'react-icons/fi';
import { MdConstruction } from 'react-icons/md';

export default function Navbar() {
  const { user, isAdmin, loginWithFacebook, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navLinks = [
    { to: '/products', label: 'Бүтээгдэхүүн' },
    { to: '/quote', label: 'Үнийн санал' },
    { to: '/track/search', label: 'Хүргэлт хянах' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-dark-900 shadow-xl">
      {/* Top bar */}
      <div className="bg-primary-700 text-white text-xs py-1.5 text-center font-body tracking-wide">
        📞 7700-0000 &nbsp;|&nbsp; 🕐 Даваа–Бямба: 09:00–18:00 &nbsp;|&nbsp; 🚚 Улаанбаатарт үнэгүй хүргэлт (₮500,000+)
      </div>

      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary-600 p-1.5 rounded-lg group-hover:bg-primary-500 transition-colors">
            <MdConstruction className="text-white text-xl" />
          </div>
          <span className="font-display text-2xl text-white font-bold tracking-widest uppercase">
            БудМат
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to}
              className="text-gray-300 hover:text-white hover:bg-dark-700 px-4 py-2 rounded-lg
                         font-body font-medium text-sm transition-all duration-200">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Cart */}
          <Link to="/cart" className="relative p-2 text-gray-300 hover:text-white hover:bg-dark-700
                                       rounded-lg transition-all duration-200">
            <FiShoppingCart size={20} />
            {itemCount > 0 && (
              <span className="cart-badge absolute -top-1 -right-1 bg-primary-600 text-white
                               text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {itemCount}
              </span>
            )}
          </Link>

          {/* User */}
          {user ? (
            <div className="relative">
              <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-dark-700 transition-all">
                {user.photo
                  ? <img src={user.photo} alt={user.name} className="w-8 h-8 rounded-full border-2 border-primary-500" />
                  : <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center">
                      <FiUser className="text-white text-sm" />
                    </div>
                }
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-semibold text-sm text-gray-800 truncate">{user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                  {isAdmin && (
                    <button onClick={() => { navigate('/admin'); setUserMenuOpen(false); }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      <FiSettings size={14} /> Админ панел
                    </button>
                  )}
                  <button onClick={() => { logout(); setUserMenuOpen(false); }}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                    <FiLogOut size={14} /> Гарах
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={loginWithFacebook}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white
                         text-sm font-semibold px-4 py-2 rounded-lg transition-all active:scale-95">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook-ээр нэвтрэх
            </button>
          )}

          {/* Mobile menu */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white">
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-dark-800 border-t border-dark-700 px-4 py-3 flex flex-col gap-1">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-white px-3 py-2 rounded-lg text-sm font-medium">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
