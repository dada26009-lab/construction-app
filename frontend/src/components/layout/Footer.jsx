import { Link } from 'react-router-dom';
import { MdConstruction } from 'react-icons/md';
import { FiFacebook, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-gray-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-primary-600 p-1.5 rounded-lg">
              <MdConstruction className="text-white text-lg" />
            </div>
            <span className="font-display text-xl text-white font-bold tracking-widest uppercase">БудМат</span>
          </div>
          <p className="text-sm leading-relaxed">
            Барилгын материалын найдвартай нийлүүлэгч. Чанарын баталгаа, хурдан хүргэлт.
          </p>
          <a href="https://facebook.com/budmat" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-blue-400 hover:text-blue-300 transition-colors text-sm">
            <FiFacebook size={16} /> Facebook хуудас
          </a>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-display text-white uppercase tracking-wide mb-4 text-sm">Бүтээгдэхүүн</h4>
          <ul className="space-y-2 text-sm">
            {['Цемент & Бетон', 'Төмөр & Металл', 'Мод & Хавтан', 'Тоосго & Чулуу', 'Будаг & Химийн бодис'].map(c => (
              <li key={c}><Link to="/products" className="hover:text-white transition-colors">{c}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-white uppercase tracking-wide mb-4 text-sm">Үйлчилгээ</h4>
          <ul className="space-y-2 text-sm">
            {[
              { to: '/quote', label: 'Үнийн санал авах' },
              { to: '/track/search', label: 'Захиалга хянах' },
              { to: '/products', label: 'Онлайн захиалга' },
            ].map(l => (
              <li key={l.to}><Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-white uppercase tracking-wide mb-4 text-sm">Холбоо барих</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><FiPhone size={14} className="mt-0.5 text-primary-500" /><span>7700-0000<br/>9900-0000</span></li>
            <li className="flex items-start gap-2"><FiMail size={14} className="mt-0.5 text-primary-500" /><span>info@budmat.mn</span></li>
            <li className="flex items-start gap-2"><FiMapPin size={14} className="mt-0.5 text-primary-500" /><span>Улаанбаатар, Сүхбаатар дүүрэг, 1-р хороо</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-dark-700 py-4 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} БудМат. Бүх эрх хуулиар хамгаалагдсан.
      </div>
    </footer>
  );
}
