import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../utils/firebase';
import { FiSearch, FiPackage, FiTruck, FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi';

const STATUS_STEPS = [
  { key: 'pending',    label: 'Хүлээн авлаа',    icon: FiClock },
  { key: 'confirmed',  label: 'Батлагдлаа',       icon: FiCheckCircle },
  { key: 'preparing',  label: 'Бэлдэж байна',     icon: FiPackage },
  { key: 'shipped',    label: 'Хүргэлтэд гарсан', icon: FiTruck },
  { key: 'delivered',  label: 'Хүргэгдлээ',       icon: FiCheckCircle },
];

export default function TrackingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder]   = useState(null);
  const [search, setSearch] = useState(id === 'search' ? '' : id);
  const [loading, setLoading] = useState(id !== 'search');
  const [error, setError]   = useState('');

  const fetchOrder = async (orderId) => {
    if (!orderId) return;
    setLoading(true); setError('');
    try {
      const snap = await getDoc(doc(db, 'orders', orderId));
      if (snap.exists()) setOrder({ id: snap.id, ...snap.data() });
      else setError('Захиалга олдсонгүй. Дугаараа шалгана уу.');
    } catch { setError('Алдаа гарлаа. Дахин оролдоно уу.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { if (id !== 'search') fetchOrder(id); }, [id]);

  const currentStep = STATUS_STEPS.findIndex(s => s.key === order?.status);

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="section-title mb-8">Захиалга хянах</h1>

      {/* Search */}
      <div className="card p-5 mb-6">
        <div className="flex gap-3">
          <input className="input-field flex-1" placeholder="Захиалгын дугаар оруулах..."
            value={search} onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && navigate(`/track/${search}`)} />
          <button onClick={() => navigate(`/track/${search}`)} className="btn-primary flex items-center gap-2">
            <FiSearch /> Хайх
          </button>
        </div>
      </div>

      {loading && <div className="text-center py-12 text-gray-400 animate-pulse">Хайж байна...</div>}
      {error && <div className="card p-5 text-center text-red-500 flex items-center justify-center gap-2"><FiAlertCircle />{error}</div>}

      {order && (
        <div className="card p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-xs text-gray-400 mb-1">Захиалгын дугаар</p>
              <p className="font-mono font-bold text-primary-700 text-sm">{order.id}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 mb-1">Нийт дүн</p>
              <p className="font-display font-bold text-lg text-dark-800">₮{order.total?.toLocaleString()}</p>
            </div>
          </div>

          {/* Progress */}
          <div className="relative mb-8">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200" />
            <div className="absolute top-5 left-0 h-0.5 bg-primary-600 transition-all duration-500"
              style={{ width: `${((currentStep) / (STATUS_STEPS.length - 1)) * 100}%` }} />
            <div className="relative flex justify-between">
              {STATUS_STEPS.map((step, i) => {
                const done = i <= currentStep;
                return (
                  <div key={step.key} className="flex flex-col items-center gap-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all
                      ${done ? 'bg-primary-600 border-primary-600' : 'bg-white border-gray-200'}`}>
                      <step.icon size={16} className={done ? 'text-white' : 'text-gray-300'} />
                    </div>
                    <span className={`text-xs text-center leading-tight max-w-[60px] ${done ? 'text-primary-700 font-semibold' : 'text-gray-400'}`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Details */}
          <div className="bg-stone-50 rounded-xl p-4 space-y-2 text-sm mb-4">
            <div className="flex justify-between"><span className="text-gray-500">Хаяг:</span><span className="font-medium text-right">{order.address}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Утас:</span><span className="font-medium">{order.userPhone}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Төлбөр:</span><span className="font-medium">{order.paymentMethod}</span></div>
          </div>

          {/* History */}
          {order.trackingHistory?.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Хөдөлгөөний түүх</p>
              <div className="space-y-2">
                {[...order.trackingHistory].reverse().map((h, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                    <div className="flex-1">
                      <span className="font-semibold">{STATUS_STEPS.find(s => s.key === h.status)?.label || h.status}</span>
                      {h.note && <span className="text-gray-500 ml-2">– {h.note}</span>}
                      <p className="text-gray-400 text-xs">{new Date(h.time).toLocaleString('mn-MN')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
