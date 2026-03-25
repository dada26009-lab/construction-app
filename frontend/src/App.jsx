import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Public pages
import HomePage       from './pages/HomePage';
import ProductsPage   from './pages/ProductsPage';
import ProductDetail  from './pages/ProductDetail';
import CartPage       from './pages/CartPage';
import CheckoutPage   from './pages/CheckoutPage';
import OrderSuccess   from './pages/OrderSuccess';
import TrackingPage   from './pages/TrackingPage';
import QuotePage      from './pages/QuotePage';
import LoginPage      from './pages/LoginPage';

// Admin pages
import AdminLayout    from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts  from './pages/admin/Products';
import AdminOrders    from './pages/admin/Orders';
import AdminQuotes    from './pages/admin/Quotes';

function ProtectedAdmin({ children }) {
  const { isAdmin } = useAuth();
  return isAdmin ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Routes>
        {/* ─── Admin Routes ─── */}
        <Route path="/admin/*" element={
          <ProtectedAdmin>
            <AdminLayout />
          </ProtectedAdmin>
        }>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="quotes" element={<AdminQuotes />} />
        </Route>

        {/* ─── Public Routes ─── */}
        <Route path="/*" element={
          <>
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/"            element={<HomePage />} />
                <Route path="/products"    element={<ProductsPage />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/cart"        element={<CartPage />} />
                <Route path="/checkout"    element={<CheckoutPage />} />
                <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="/track/:id"   element={<TrackingPage />} />
                <Route path="/quote"       element={<QuotePage />} />
                <Route path="/login"       element={<LoginPage />} />
              </Routes>
            </main>
            <Footer />
          </>
        } />
      </Routes>
    </div>
  );
}
