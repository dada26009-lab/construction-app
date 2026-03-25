import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../utils/db';
import ProductCard from '../components/shop/ProductCard';
import { FiArrowRight, FiTruck, FiShield, FiAward, FiPhone } from 'react-icons/fi';
import { MdConstruction, MdRoofing, MdFoundation } from 'react-icons/md';

const CATEGORIES = [
  { name: 'Цемент & Бетон', icon: MdFoundation, color: 'bg-gray-100 text-gray-700', value: 'cement' },
  { name: 'Төмөр & Металл', icon: MdConstruction, color: 'bg-orange-100 text-orange-700', value: 'metal' },
  { name: 'Мод & Хавтан', icon: MdRoofing, color: 'bg-amber-100 text-amber-700', value: 'wood' },
  { name: 'Будаг & Химийн', icon: FiShield, color: 'bg-blue-100 text-blue-700', value: 'paint' },
];

const FEATURES = [
  { icon: FiTruck, title: 'Хурдан хүргэлт', desc: 'Улаанбаатарт 24 цагт хүргэнэ' },
  { icon: FiShield, title: 'Чанарын баталгаа', desc: '100% оригинал бүтээгдэхүүн' },
  { icon: FiAward, title: '10+ жилийн туршлага', desc: 'Найдвартай нийлүүлэгч' },
  { icon: FiPhone, title: '24/7 дэмжлэг', desc: 'Утас, мессежээр холбоо барина' },
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then(p => { setFeatured(p.slice(0, 8)); setLoading(false); });
  }, []);

  return (
    <div>
      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="relative bg-dark-900 overflow-hidden min-h-[540px] flex items-center">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/80 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 py-20 animate-fade-in">
          <p className="text-primary-400 font-mono text-sm tracking-widest uppercase mb-3">
            // Монголын тэргүүлэх
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-white font-bold uppercase leading-none mb-6">
            Барилгын<br />
            <span className="text-primary-500">Материал</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-md mb-8 font-body">
            Цемент, төмөр, мод болон бүх төрлийн барилгын материалыг хямд үнээр, шуурхай хүргэлттэйгээр авна уу.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/products" className="btn-primary flex items-center gap-2">
              Бүтээгдэхүүн үзэх <FiArrowRight />
            </Link>
            <Link to="/quote" className="btn-secondary flex items-center gap-2">
              Үнийн санал авах
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─────────────────────────────────────── */}
      <section className="bg-primary-700">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {FEATURES.map(f => (
            <div key={f.title} className="flex items-center gap-3 text-white">
              <f.icon size={24} className="text-primary-200 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm">{f.title}</p>
                <p className="text-primary-200 text-xs">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CATEGORIES ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="section-title mb-8">Ангилал</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map(cat => (
            <Link key={cat.value} to={`/products?category=${cat.value}`}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-gray-100
                         bg-white hover:border-primary-300 hover:shadow-lg transition-all duration-300 group">
              <div className={`p-4 rounded-xl ${cat.color} group-hover:scale-110 transition-transform`}>
                <cat.icon size={28} />
              </div>
              <span className="font-display font-semibold text-gray-700 text-center text-sm uppercase tracking-wide">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="section-title">Онцлох бүтээгдэхүүн</h2>
          <Link to="/products" className="flex items-center gap-1 text-primary-600 hover:text-primary-700 font-semibold text-sm">
            Бүгдийг харах <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-200 rounded-2xl h-72" />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <MdConstruction size={48} className="mx-auto mb-3 opacity-30" />
            <p>Бүтээгдэхүүн байхгүй байна. Админ панелаас нэмнэ үү.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* ─── CTA BANNER ───────────────────────────────────── */}
      <section className="bg-dark-800 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl text-white font-bold uppercase mb-4">
            Том захиалгад онцгой үнэ!
          </h2>
          <p className="text-gray-400 mb-8">
            Их хэмжээний захиалгад хөнгөлөлт, тусгай нөхцөл олгоно.
          </p>
          <Link to="/quote" className="btn-primary text-base inline-flex items-center gap-2">
            Үнийн санал авах <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
