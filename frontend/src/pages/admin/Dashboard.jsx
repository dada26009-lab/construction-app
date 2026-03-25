import { useState, useEffect } from 'react';
import { getDashboardStats, getOrders } from '../../utils/db';
import { FiShoppingBag, FiPackage, FiFileText, FiTrendingUp } from 'react-icons/fi';

const STATUS_LABELS = {
  pending:   { label: 'Хүлээгдэж байна', color: 'bg-yellow-100 text-yellow-700' },
  confirmed: { label: 'Батлагдсан',       color: 'bg-blue-100 text-blue-700' },
  preparing: { label: 'Бэлдэж байна',     color: 'bg-purple-100 text-purple-700' },
  shipped:   { label: 'Хүргэлтэд',        color: 'bg-orange-100 text-orange-700' },
  delivered: { label: 'Хүргэгдсэн',       color: 'bg-green-100 text-green-700' },
  cancelled: { label: 'Цуцлагдсан',       color: 'bg-red-100 text-red-700' },
};

export default function AdminDashboard() {
  const [stats, setStats]   = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getDashboardStats().then(setStats);
    getOrders().then(o => setOrders(o.slice(0, 10)));
  }, []);

  const cards = stats ? [
    { label: 'Нийт захиалга',  value: stats.totalOrders,  icon: FiShoppingBag, color: 'bg-blue-50 text-blue-600' },
    { label: 'Нийт орлого',    value: `₮${stats.totalRevenue.toLocaleString()}`, icon: FiTrendingUp, color: 'bg-green-50 text-green-600' },
    { label: 'Хүлээгдэж буй', value: stats.pendingOrders, icon: FiShoppingBag, color: 'bg-yellow-50 text-yellow-600' },
    { label: 'Бүтээгдэхүүн',  value: stats.totalProducts, icon: FiPackage,     color: 'bg-purple-50 text-purple-600' },
    { label: 'Шинэ санал',    value: stats.newQuotes,     icon: FiFileText,    color: 'bg-orange-50 text-orange-600' },
  ] : [];

  return (
    <div className="p-6">
      <h1 className="font-display text-2xl font-bold uppercase text-dark-800 mb-6">Хянах самбар</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {cards.map(c => (
          <div key={c.label} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${c.color}`}>
              <c.icon size={18} />
            </div>
            <p className="font-display text-2xl font-bold text-dark-800">{c.value}</p>
            <p className="text-gray-400 text-xs mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-display font-bold uppercase text-sm text-gray-500">Сүүлийн захиалгууд</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Дугаар', 'Нэр', 'Утас', 'Дүн', 'Төлөв', 'Огноо'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map(o => {
                const s = STATUS_LABELS[o.status] || { label: o.status, color: 'bg-gray-100 text-gray-600' };
                return (
                  <tr key={o.id} className="border-b border-gray-50 hover:bg-stone-50 transition-colors">
                    <td className="px-5 py-3 font-mono text-xs text-gray-400">{o.id.slice(0, 8)}...</td>
                    <td className="px-5 py-3 font-semibold text-gray-700">{o.userName}</td>
                    <td className="px-5 py-3 text-gray-500">{o.userPhone}</td>
                    <td className="px-5 py-3 font-display font-bold text-primary-700">₮{o.total?.toLocaleString()}</td>
                    <td className="px-5 py-3"><span className={`badge ${s.color}`}>{s.label}</span></td>
                    <td className="px-5 py-3 text-gray-400 text-xs">
                      {o.createdAt?.toDate ? o.createdAt.toDate().toLocaleDateString('mn-MN') : '—'}
                    </td>
                  </tr>
                );
              })}
              {orders.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-10 text-center text-gray-400">Захиалга байхгүй байна</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
