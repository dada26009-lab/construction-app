import { useState, useEffect } from 'react';
import { getOrders, updateOrderStatus } from '../../utils/db';
import { FiEye, FiX, FiChevronDown } from 'react-icons/fi';
import toast from 'react-hot-toast';

const STATUSES = [
  { key: 'pending',   label: 'Хүлээгдэж байна', color: 'bg-yellow-100 text-yellow-700' },
  { key: 'confirmed', label: 'Батлагдсан',       color: 'bg-blue-100 text-blue-700' },
  { key: 'preparing', label: 'Бэлдэж байна',     color: 'bg-purple-100 text-purple-700' },
  { key: 'shipped',   label: 'Хүргэлтэд гарсан', color: 'bg-orange-100 text-orange-700' },
  { key: 'delivered', label: 'Хүргэгдсэн',       color: 'bg-green-100 text-green-700' },
  { key: 'cancelled', label: 'Цуцлагдсан',       color: 'bg-red-100 text-red-700' },
];

const getStatus = k => STATUSES.find(s => s.key === k) || { label: k, color: 'bg-gray-100 text-gray-600' };

export default function AdminOrders() {
  const [orders, setOrders]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter]     = useState('');

  const load = () => { setLoading(true); getOrders().then(setOrders).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleStatus = async (orderId, status) => {
    try {
      await updateOrderStatus(orderId, status);
      toast.success('Төлөв шинэчлэгдлээ');
      load();
      if (selected?.id === orderId) setSelected(prev => ({ ...prev, status }));
    } catch { toast.error('Алдаа гарлаа'); }
  };

  const filtered = filter ? orders.filter(o => o.status === filter) : orders;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold uppercase text-dark-800">Захиалгууд</h1>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setFilter('')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${!filter ? 'bg-dark-800 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>Бүгд</button>
          {STATUSES.map(s => (
            <button key={s.key} onClick={() => setFilter(s.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${filter === s.key ? 'bg-dark-800 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              {['Дугаар', 'Нэр', 'Утас', 'Хаяг', 'Дүн', 'Төлбөр', 'Төлөв', 'Огноо', ''].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => {
              const s = getStatus(o.status);
              return (
                <tr key={o.id} className="border-b border-gray-50 hover:bg-stone-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-gray-400">{o.id.slice(0, 8)}</td>
                  <td className="px-4 py-3 font-semibold text-gray-700">{o.userName}</td>
                  <td className="px-4 py-3 text-gray-500">{o.userPhone}</td>
                  <td className="px-4 py-3 text-gray-500 max-w-[120px] truncate">{o.address}</td>
                  <td className="px-4 py-3 font-display font-bold text-primary-700 text-sm">₮{o.total?.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{o.paymentMethod}</td>
                  <td className="px-4 py-3">
                    <div className="relative">
                      <select value={o.status} onChange={e => handleStatus(o.id, e.target.value)}
                        className={`badge pr-6 cursor-pointer appearance-none border-0 outline-0 ${s.color}`}>
                        {STATUSES.map(st => <option key={st.key} value={st.key}>{st.label}</option>)}
                      </select>
                      <FiChevronDown size={10} className="absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs">
                    {o.createdAt?.toDate ? o.createdAt.toDate().toLocaleDateString('mn-MN') : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => setSelected(o)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                      <FiEye size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && !loading && (
              <tr><td colSpan={9} className="px-5 py-16 text-center text-gray-400">Захиалга байхгүй байна</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-display font-bold uppercase">Захиалгын дэлгэрэнгүй</h2>
              <button onClick={() => setSelected(null)} className="p-2 hover:bg-gray-100 rounded-lg"><FiX /></button>
            </div>
            <div className="p-5 space-y-4 text-sm">
              <div className="bg-stone-50 rounded-xl p-4 space-y-2">
                {[
                  ['Дугаар', selected.id],
                  ['Нэр', selected.userName],
                  ['Утас', selected.userPhone],
                  ['Хаяг', selected.address],
                  ['Төлбөр', selected.paymentMethod],
                  ['Тэмдэглэл', selected.note || '—'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <span className="text-gray-400 flex-shrink-0">{k}</span>
                    <span className="font-medium text-right">{v}</span>
                  </div>
                ))}
              </div>
              <div>
                <p className="font-semibold text-gray-500 uppercase text-xs tracking-wide mb-2">Бараа</p>
                {selected.items?.map((item, i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-gray-50">
                    <span>{item.name} × {item.quantity} {item.unit}</span>
                    <span className="font-display font-bold text-primary-700">₮{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex justify-between pt-3 font-bold">
                  <span>Нийт</span>
                  <span className="font-display text-primary-700">₮{selected.total?.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <select className="input-field flex-1" value={selected.status}
                  onChange={e => { handleStatus(selected.id, e.target.value); setSelected(prev => ({ ...prev, status: e.target.value })); }}>
                  {STATUSES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
