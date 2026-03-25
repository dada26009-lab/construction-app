import { useState } from 'react';
import { createQuoteRequest } from '../utils/db';
import toast from 'react-hot-toast';
import { FiSend, FiPlus, FiTrash2 } from 'react-icons/fi';

export default function QuotePage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', note: '' });
  const [items, setItems] = useState([{ name: '', qty: '', unit: 'ш' }]);

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const setItem = (i, k) => e => {
    setItems(arr => arr.map((it, idx) => idx === i ? { ...it, [k]: e.target.value } : it));
  };
  const addItem    = () => setItems(a => [...a, { name: '', qty: '', unit: 'ш' }]);
  const removeItem = i  => setItems(a => a.filter((_, idx) => idx !== i));

  const handleSubmit = async () => {
    if (!form.name || !form.phone) { toast.error('Нэр, утасны дугаар оруулна уу'); return; }
    if (items.every(i => !i.name)) { toast.error('Хамгийн нэг бүтээгдэхүүн нэмнэ үү'); return; }
    setLoading(true);
    try {
      await createQuoteRequest({ ...form, items: items.filter(i => i.name) });
      setSubmitted(true);
    } catch { toast.error('Алдаа гарлаа. Дахин оролдоно уу.'); }
    finally { setLoading(false); }
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-6">✅</div>
        <h1 className="font-display text-3xl font-bold uppercase mb-3">Хүсэлт илгээгдлээ!</h1>
        <p className="text-gray-600 mb-8">Бид ажлын 1-2 цагийн дотор тантай холбоо барих болно.</p>
        <button onClick={() => { setSubmitted(false); setForm({ name:'',phone:'',email:'',company:'',note:'' }); setItems([{name:'',qty:'',unit:'ш'}]); }}
          className="btn-secondary">Дахин илгээх</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="section-title mb-2">Үнийн санал авах</h1>
      <p className="text-gray-500 mb-8">Мэдээллээ бөглөн, хэрэгцээтэй материалаа жагсаана уу. Бид тантай шуурхай холбоо барина.</p>

      <div className="space-y-5">
        {/* Contact */}
        <div className="card p-5">
          <h3 className="font-display font-bold uppercase text-sm text-gray-500 mb-4">Холбоо барих</h3>
          <div className="grid grid-cols-2 gap-3">
            <input className="input-field" placeholder="Нэр *"           value={form.name}    onChange={set('name')} />
            <input className="input-field" placeholder="Утас *"          type="tel" value={form.phone}   onChange={set('phone')} />
            <input className="input-field" placeholder="Email"           type="email" value={form.email} onChange={set('email')} />
            <input className="input-field" placeholder="Компанийн нэр"   value={form.company} onChange={set('company')} />
          </div>
        </div>

        {/* Items */}
        <div className="card p-5">
          <h3 className="font-display font-bold uppercase text-sm text-gray-500 mb-4">Бүтээгдэхүүний жагсаалт</h3>
          <div className="space-y-3">
            {items.map((item, i) => (
              <div key={i} className="flex gap-2 items-start">
                <input className="input-field flex-1" placeholder="Бүтээгдэхүүний нэр *"
                  value={item.name} onChange={setItem(i, 'name')} />
                <input className="input-field w-24" placeholder="Тоо" type="number"
                  value={item.qty} onChange={setItem(i, 'qty')} />
                <select className="input-field w-20" value={item.unit} onChange={setItem(i, 'unit')}>
                  {['ш','м','м²','м³','кг','т','уут','рулон'].map(u => <option key={u}>{u}</option>)}
                </select>
                {items.length > 1 && (
                  <button onClick={() => removeItem(i)} className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <FiTrash2 size={16} />
                  </button>
                )}
              </div>
            ))}
            <button onClick={addItem} className="w-full py-2 border-2 border-dashed border-gray-200 hover:border-primary-400 text-gray-400 hover:text-primary-600 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2">
              <FiPlus /> Мөр нэмэх
            </button>
          </div>
        </div>

        {/* Note */}
        <div className="card p-5">
          <h3 className="font-display font-bold uppercase text-sm text-gray-500 mb-3">Нэмэлт тайлбар</h3>
          <textarea className="input-field resize-none" rows={3} placeholder="Хүргэлтийн хаяг, онцгой шаардлага..."
            value={form.note} onChange={set('note')} />
        </div>

        <button onClick={handleSubmit} disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 text-base disabled:opacity-60">
          <FiSend /> {loading ? 'Илгээж байна...' : 'Үнийн санал илгээх'}
        </button>
      </div>
    </div>
  );
}
