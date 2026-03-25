import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MdConstruction } from 'react-icons/md';
import { FiGrid, FiPackage, FiShoppingBag, FiFileText, FiLogOut, FiExternalLink } from 'react-icons/fi';

const NAV = [
  { to: '/admin',          label: 'Хянах самбар', icon: FiGrid,      end: true },
  { to: '/admin/products', label: 'Бүтээгдэхүүн', icon: FiPackage },
  { to: '/admin/orders',   label: 'Захиалгууд',   icon: FiShoppingBag },
  { to: '/admin/quotes',   label: 'Үнийн санал',  icon: FiFileText },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-stone-100 font-body">
      {/* Sidebar */}
      <aside className="w-60 bg-dark-900 flex flex-col flex-shrink-0">
        <div className="p-5 border-b border-dark-700">
          <div className="flex items-center gap-2">
            <div className="bg-primary-600 p-1.5 rounded-lg">
              <MdConstruction className="text-white text-lg" />
            </div>
            <div>
              <p className="font-display text-white font-bold uppercase tracking-wider text-sm">БудМат</p>
              <p className="text-gray-500 text-xs">Админ панел</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {NAV.map(n => (
            <NavLink key={n.to} to={n.to} end={n.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-white hover:bg-dark-700'
                }`
              }>
              <n.icon size={16} /> {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-dark-700 space-y-1">
          <button onClick={() => navigate('/')}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-dark-700 w-full transition-all">
            <FiExternalLink size={16} /> Вебсайт харах
          </button>
          <button onClick={() => { logout(); navigate('/'); }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-dark-700 w-full transition-all">
            <FiLogOut size={16} /> Гарах
          </button>
        </div>

        {user && (
          <div className="p-3 border-t border-dark-700">
            <div className="flex items-center gap-2">
              {user.photo && <img src={user.photo} className="w-7 h-7 rounded-full" alt="" />}
              <div className="min-w-0">
                <p className="text-white text-xs font-semibold truncate">{user.name}</p>
                <p className="text-gray-500 text-xs truncate">{user.email}</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
