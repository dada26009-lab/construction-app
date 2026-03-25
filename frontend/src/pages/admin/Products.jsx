import { useState, useEffect, useRef } from 'react';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../../utils/db';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../../utils/firebase';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiUpload, FiPackage } from 'react-icons/fi';
import toast from 'react-hot-toast';

const EMPTY = { name: '', category: '', price: '', unit: 'ш', stock: '', brand: '', description: '', image: '', active: true };
const UNITS = ['ш','м','м²','м³','кг','т','уут','рулон','литр'];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState(false);
  const [editing, setEditing]   = useState(null);
  const [form, setForm]         = useState(EMPTY);
  const [saving, setSaving]     = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();

  const load = () => { setLoading(true); getProducts().then(setProducts).finally(() => setLoading(false)); };
  useEffect(load, []);

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const openAdd  = () => { setEditing(null); setForm(EMPTY); setModal(true); };
  const openEdit = p  => { setEditing(p.id); setForm({ ...p, price: String(p.price), stock: String(p.stock) }); setModal(true); };

  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const storageRef = ref(storage, `products/${Date.now()}_${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setForm(f => ({ ...f, image: url }));
      toast.success('Зураг байршуулагдлаа');
    } catch { toast.error('Зураг байршуулахад алдаа гарлаа'); }
    finally { setUploading(false); }
  };

  const handleSave = async () => {
    if (!form.name || !form.price) { toast.error('Нэр, үнэ оруулна уу'); return; }
    setSaving(true);
    try {
      const data = { ...form, price: Number(form.price), stock: Number(form.stock) || 0 };
      if (editing) await updateProduct(editing, data);
      else          await addProduct(data);
      toast.success(editing ? 'Засварлагдлаа' : 'Нэмэгдлээ');
      setModal(false); load();
    } catch { toast.error('Алдаа гарлаа'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`"${name}" устгах уу?`)) return;
    await deleteProduct(id);
    toast.success('Устгагдлаа'); load();
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold uppercase text-dark-800">Бүтээгдэхүүн</h1>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2 text-sm">
          <FiPlus /> Нэмэх
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => <div key={i} className="animate-pulse bg-white rounded-2xl h-56" />)}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Зураг', 'Нэр', 'Ангилал', 'Үнэ', 'Нөөц', 'Үйлдэл'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-b border-gray-50 hover:bg-stone-50 transition-colors">
                  <td className="px-5 py-3">
                    {p.image
                      ? <img src={p.image} alt={p.name} className="w-10 h-10 rounded-xl object-cover border border-gray-100" />
                      : <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-300"><FiPackage /></div>
                    }
                  </td>
                  <td className="px-5 py-3 font-semibold text-gray-700">{p.name}</td>
                  <td className="px-5 py-3 text-gray-500">{p.category}</td>
                  <td className="px-5 py-3 font-display font-bold text-primary-700">₮{p.price?.toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <span className={`badge ${p.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                      {p.stock} {p.unit}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><FiEdit2 size={14} /></button>
                      <button onClick={() => handleDelete(p.id, p.name)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><FiTrash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-16 text-center text-gray-400">Бүтээгдэхүүн байхгүй байна</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-display font-bold uppercase">{editing ? 'Засварлах' : 'Бүтээгдэхүүн нэмэх'}</h2>
              <button onClick={() => setModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><FiX /></button>
            </div>
            <div className="p-5 space-y-3">
              {/* Image upload */}
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-primary-400 transition-colors"
                onClick={() => fileRef.current.click()}>
                {form.image
                  ? <img src={form.image} alt="" className="h-24 mx-auto rounded-xl object-cover" />
                  : <div className="text-gray-400 py-4">
                      <FiUpload size={24} className="mx-auto mb-2" />
                      <p className="text-sm">{uploading ? 'Байршуулж байна...' : 'Зураг оруулах'}</p>
                    </div>
                }
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
              </div>

              <input className="input-field" placeholder="Нэр *" value={form.name} onChange={set('name')} />
              <div className="grid grid-cols-2 gap-3">
                <input className="input-field" placeholder="Ангилал" value={form.category} onChange={set('category')} />
                <input className="input-field" placeholder="Брэнд" value={form.brand} onChange={set('brand')} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input className="input-field" placeholder="Үнэ *" type="number" value={form.price} onChange={set('price')} />
                <input className="input-field" placeholder="Нөөц" type="number" value={form.stock} onChange={set('stock')} />
                <select className="input-field" value={form.unit} onChange={set('unit')}>
                  {UNITS.map(u => <option key={u}>{u}</option>)}
                </select>
              </div>
              <textarea className="input-field resize-none" rows={3} placeholder="Тайлбар" value={form.description} onChange={set('description')} />

              <button onClick={handleSave} disabled={saving}
                className="btn-primary w-full disabled:opacity-60">
                {saving ? 'Хадгалж байна...' : 'Хадгалах'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
