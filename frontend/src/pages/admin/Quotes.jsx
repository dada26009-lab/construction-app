import { useState, useEffect } from 'react';
import { getQuotes } from '../../utils/db';
import { updateDoc, doc } from 'firebase/firestore';
import { db } from '../../utils/firebase';
import { FiEye, FiX, FiPhone, FiMail } from 'react-icons/fi';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = [
  { key: 'new',        label: 'Шинэ',          color: 'bg-blue-100 text-blue-700' },
  { key: 'contacted',  label: 'Холбоо барьсан', color: 'bg-yellow-100 text-yellow-700' },
  { key: 'quoted',     label: 'Санал өгсөн',    color: 'bg-purple-100 text-purple-700' },
  { key: 'closed',     label: 'Хаагдсан',       color: 'bg-green-100 text-green-700' },
  { key: 'lost',       label: 'Болсонгүй',      color: 'bg-red-100 text-red-600' },
];
const getStatus = k => STATUS_OPTIONS.find(s => s.key === k) || { label: k, color: 'bg-gray-100 text-gray-600' };

export default function AdminQuotes() {
  const [quotes, setQuotes]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [selected, setSelected] = useState(null);

  const load = () => { setLoading(true); getQuotes().then(setQuotes).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleStatus = async (id, status) => {
    try {
      await updateDoc(doc(db, 'quotes', id), { status });
      toast.success('Төлөв шинэчлэгдлээ');
      load();
    } catch { toast.error('Алдаа гарлаа'); }
  };

  return (
    <div className="p-6">
      <h1 className="font-display text-2xl font-bold uppercase text-dark-800 mb-6">Үнийн санал хүсэлтүүд</h1>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              {['Нэр', 'Утас', 'Email', 'Компани', 'Барааны тоо', 'Төлөв', 'Огноо', ''].map(h => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {quotes.map(q => {
              const s = getStatus(q.status);
              return (
                <tr key={q.id} className="border-b border-gray-50 hover:bg-stone-50 transition-colors">
                  <td className="px-5 py-3 font-semibold text-gray-700">{q.name}</td>
                  <td className="px-5 py-3 text-gray-500">{q.phone}</td>
                  <td className="px-5 py-3 text-gray-500 text-xs">{q.email || '—'}</td>
                  <td className="px-5 py-3 text-gray-500">{q.company || '—'}</td>
                  <td className="px-5 py-3 text-center">{q.items?.length || 0}</td>
                  <td className="px-5 py-3">
                    <select value={q.status} onChange={e => handleStatus(q.id, e.target.value)}
                      className={`badge cursor-pointer border-0 outline-0 ${s.color}`}>
                      {STATUS_OPTIONS.map(st => <option key={st.key} value={st.key}>{st.label}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-gray-400 text-xs">
                    {q.createdAt?.toDate ? q.createdAt.toDate().toLocaleDateString('mn-MN') : '—'}
                  </td>
                  <td className="px-5 py-3">
                    <button onClick={() => setSelected(q)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                      <FiEye size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
            {quotes.length === 0 && !loading && (
              <tr><td colSpan={8} className="px-5 py-16 text-center text-gray-400">Хүсэлт байхгүй байна</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-display font-bold uppercase">Үнийн санал дэлгэрэнгүй</h2>
              <button onClick={() => setSelected(null)} className="p-2 hover:bg-gray-100 rounded-lg"><FiX /></button>
            </div>
            <div className="p-5 space-y-4 text-sm">
              <div className="bg-stone-50 rounded-xl p-4 space-y-2">
                <div className="flex gap-3 items-center">
                  <div className="flex-1">
                    <p className="font-bold text-gray-800 text-base">{selected.name}</p>
                    {selected.company && <p className="text-gray-500 text-xs">{selected.company}</p>}
                  </div>
                  <div className="flex gap-2">
                    <a href={`tel:${selected.phone}`} className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"><FiPhone size={14} /></a>
                    {selected.email && <a href={`mailto:${selected.email}`} className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"><FiMail size={14} /></a>}
                  </div>
                </div>
                <div className="flex justify-between"><span className="text-gray-400">Утас</span><span>{selected.phone}</span></div>
                {selected.email && <div className="flex justify-between"><span className="text-gray-400">Email</span><span>{selected.email}</span></div>}
                {selected.note && <div className="pt-2 border-t border-gray-100"><p className="text-gray-400 text-xs mb-1">Тэмдэглэл:</p><p>{selected.note}</p></div>}
              </div>

              <div>
                <p className="font-semibold text-gray-500 uppercase text-xs tracking-wide mb-2">Хүссэн бараа</p>
                <div className="space-y-2">
                  {selected.items?.map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-gray-50">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-gray-500">{item.qty} {item.unit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <select className="input-field" value={selected.status}
                onChange={e => { handleStatus(selected.id, e.target.value); setSelected(p => ({ ...p, status: e.target.value })); }}>
                {STATUS_OPTIONS.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
