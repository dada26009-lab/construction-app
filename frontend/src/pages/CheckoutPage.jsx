import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../utils/db';
import toast from 'react-hot-toast';
import { FiMapPin, FiPhone, FiUser, FiTruck } from 'react-icons/fi';

const PAYMENT_METHODS = [
  { id: 'qpay', label: 'QPay', icon: '📱' },
  { id: 'transfer', label: 'Банкны шилжүүлэг', icon: '🏦' },
  { id: 'cash', label: 'Бэлнээр (хүргэлтэд)', icon: '💵' },
];

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { user, loginWithFacebook } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '', phone: '', address: '', district: '', note: '', paymentMethod: 'qpay'
  });

  const deliveryFee = total >= 500000 ? 0 : 15000;
  const grandTotal  = total + deliveryFee;

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!user) { toast.error('Нэвтрэнэ үү'); return; }
    if (!form.name || !form.phone || !form.address) { toast.error('Бүх талбарыг бөглөнө үү'); return; }
    if (items.length === 0) { toast.error('Сагс хоосон байна'); return; }

    setLoading(true);
    try {
      const orderId = await createOrder({
        userId: user.uid, userName: form.name, userPhone: form.phone,
        address: `${form.district} ${form.address}`,
        note: form.note, paymentMethod: form.paymentMethod,
        items: items.map(i => ({ productId: i.id, name: i.name, price: i.price, quantity: i.qty, unit: i.unit })),
        subtotal: total, deliveryFee, total: grandTotal,
      });
      clearCart();
      navigate(`/order-success?id=${orderId}`);
    } catch (err) {
      toast.error('Захиалга илгээхэд алдаа гарлаа');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <h2 className="font-display text-2xl font-bold mb-4 uppercase">Нэвтрэх шаардлагатай</h2>
        <button onClick={loginWithFacebook} className="btn-primary flex items-center gap-2 mx-auto">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          Facebook-ээр нэвтрэх
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="section-title mb-8">Захиалга батлах</h1>
      <div className="grid md:grid-cols-5 gap-8">
        {/* Form */}
        <div className="md:col-span-3 space-y-5">
          <div className="card p-5">
            <h3 className="font-display font-bold uppercase text-sm text-gray-500 mb-4 flex items-center gap-2"><FiUser size={14} /> Хувийн мэдээлэл</h3>
            <div className="space-y-3">
              <input className="input-field" placeholder="Нэр *" value={form.name} onChange={set('name')} />
              <input className="input-field" placeholder="Утасны дугаар *" type="tel" value={form.phone} onChange={set('phone')} />
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-display font-bold uppercase text-sm text-gray-500 mb-4 flex items-center gap-2"><FiMapPin size={14} /> Хүргэлтийн хаяг</h3>
            <div className="space-y-3">
              <select className="input-field" value={form.district} onChange={set('district')}>
                <option value="">Дүүрэг сонгох *</option>
                {['Сүхбаатар', 'Чингэлтэй', 'Баянзүрх', 'Баянгол', 'Хан-Уул', 'Сонгинохайрхан', 'Налайх', 'Багануур', 'Багахангай'].map(d => <option key={d}>{d}</option>)}
              </select>
              <input className="input-field" placeholder="Дэлгэрэнгүй хаяг *" value={form.address} onChange={set('address')} />
              <textarea className="input-field resize-none" rows={2} placeholder="Нэмэлт тайлбар (хаяг чиглэл г.м)" value={form.note} onChange={set('note')} />
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-display font-bold uppercase text-sm text-gray-500 mb-4 flex items-center gap-2"><FiPhone size={14} /> Төлбөрийн арга</h3>
            <div className="space-y-2">
              {PAYMENT_METHODS.map(m => (
                <label key={m.id} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${form.paymentMethod === m.id ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" name="payment" value={m.id} checked={form.paymentMethod === m.id} onChange={set('paymentMethod')} className="accent-primary-600" />
                  <span className="text-lg">{m.icon}</span>
                  <span className="font-medium text-sm">{m.label}</span>
                </label>
              ))}
            </div>
            {form.paymentMethod === 'transfer' && (
              <div className="mt-3 p-3 bg-blue-50 rounded-xl text-sm text-blue-700">
                <p className="font-semibold">Дансны мэдээлэл:</p>
                <p>Хаан банк: 5000 1234 5678</p>
                <p>Нэр: БудМат ХХК</p>
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        <div className="md:col-span-2">
          <div className="card p-5 sticky top-24">
            <h3 className="font-display text-lg font-bold uppercase mb-4">Захиалгын дүн</h3>
            <div className="space-y-2 mb-4">
              {items.map(i => (
                <div key={i.id} className="flex justify-between text-sm">
                  <span className="text-gray-600 truncate mr-2">{i.name} ×{i.qty}</span>
                  <span className="font-semibold flex-shrink-0">₮{(i.price * i.qty).toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t border-gray-100 pt-2 space-y-1.5 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Хүргэлт</span>
                  <span className={deliveryFee === 0 ? 'text-green-600' : ''}>{deliveryFee === 0 ? 'Үнэгүй' : `₮${deliveryFee.toLocaleString()}`}</span>
                </div>
                <div className="flex justify-between font-bold text-base pt-1">
                  <span>Нийт</span>
                  <span className="font-display text-primary-700">₮{grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
            <button onClick={handleSubmit} disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
              <FiTruck /> {loading ? 'Илгээж байна...' : 'Захиалга өгөх'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
