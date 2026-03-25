import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiTrash2, FiMinus, FiPlus, FiShoppingCart, FiArrowRight } from 'react-icons/fi';

export default function CartPage() {
  const { items, total, removeItem, updateQty, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <FiShoppingCart size={64} className="mx-auto mb-4 text-gray-200" />
        <h2 className="font-display text-2xl font-bold text-gray-400 mb-4 uppercase">Сагс хоосон байна</h2>
        <Link to="/products" className="btn-primary inline-flex items-center gap-2">
          Бүтээгдэхүүн үзэх <FiArrowRight />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="section-title">Сагс</h1>
        <button onClick={clearCart} className="text-red-500 hover:text-red-600 text-sm font-medium flex items-center gap-1">
          <FiTrash2 size={14} /> Цэвэрлэх
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Items */}
        <div className="md:col-span-2 space-y-3">
          {items.map(item => (
            <div key={item.id} className="card p-4 flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                {item.image
                  ? <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center text-gray-300 text-2xl">📦</div>
                }
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800 text-sm truncate">{item.name}</h3>
                <p className="text-primary-600 font-bold font-display">₮{item.price?.toLocaleString()}<span className="text-gray-400 text-xs font-body ml-1">/{item.unit}</span></p>
              </div>
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-2.5 py-1.5 hover:bg-gray-100 transition-colors"><FiMinus size={12} /></button>
                <span className="px-3 text-sm font-mono font-semibold">{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-2.5 py-1.5 hover:bg-gray-100 transition-colors"><FiPlus size={12} /></button>
              </div>
              <div className="text-right w-24">
                <p className="font-bold text-gray-800 font-display text-sm">₮{(item.price * item.qty).toLocaleString()}</p>
                <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600 text-xs mt-1 flex items-center gap-0.5 ml-auto">
                  <FiTrash2 size={11} /> Хасах
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="md:col-span-1">
          <div className="card p-5 sticky top-24">
            <h3 className="font-display text-lg font-bold uppercase mb-4 text-dark-800">Дүн</h3>
            <div className="space-y-2 mb-4 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Барааны үнэ</span><span>₮{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Хүргэлт</span>
                <span className="text-green-600">{total >= 500000 ? 'Үнэгүй' : '₮15,000'}</span>
              </div>
              <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-base">
                <span>Нийт</span>
                <span className="font-display text-primary-700">₮{(total + (total >= 500000 ? 0 : 15000)).toLocaleString()}</span>
              </div>
            </div>
            {total < 500000 && (
              <p className="text-xs text-amber-600 bg-amber-50 rounded-lg p-2 mb-4">
                ₮{(500000 - total).toLocaleString()} дахин авбал үнэгүй хүргэлт авна!
              </p>
            )}
            <Link to="/checkout" className="btn-primary w-full text-center flex items-center justify-center gap-2">
              Захиалах <FiArrowRight />
            </Link>
            <Link to="/products" className="block text-center text-sm text-gray-500 hover:text-primary-600 mt-3">
              Дэлгүүрлэлт үргэлжлүүлэх
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
