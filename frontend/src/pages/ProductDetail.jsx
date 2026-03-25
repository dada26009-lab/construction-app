import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct } from '../utils/db';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiArrowLeft, FiMinus, FiPlus, FiPackage } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    getProduct(id).then(p => { setProduct(p); setLoading(false); });
  }, [id]);

  const handleAdd = () => {
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image, unit: product.unit, qty });
    toast.success(`${product.name} сагсанд нэмэгдлээ!`);
  };

  if (loading) return <div className="max-w-5xl mx-auto px-4 py-16 text-center"><div className="animate-pulse text-gray-400">Уншиж байна...</div></div>;
  if (!product) return <div className="max-w-5xl mx-auto px-4 py-16 text-center text-gray-400">Бүтээгдэхүүн олдсонгүй</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link to="/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-600 mb-8 text-sm font-medium">
        <FiArrowLeft /> Буцах
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-square">
          {product.image
            ? <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            : <div className="w-full h-full flex items-center justify-center text-gray-300"><FiPackage size={80} /></div>
          }
        </div>

        {/* Info */}
        <div>
          <p className="text-primary-600 font-semibold uppercase tracking-wide text-sm mb-2">{product.category}</p>
          <h1 className="font-display text-3xl font-bold text-dark-800 mb-4">{product.name}</h1>
          <p className="text-gray-600 leading-relaxed mb-6">{product.description || 'Тайлбар байхгүй байна.'}</p>

          <div className="bg-stone-50 rounded-2xl p-5 mb-6 space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500 text-sm">Нэгж үнэ</span>
              <span className="font-display text-2xl font-bold text-primary-700">₮{product.price?.toLocaleString()} <span className="text-sm text-gray-400">/ {product.unit}</span></span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 text-sm">Нөөц</span>
              <span className={`text-sm font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                {product.stock > 0 ? `${product.stock} ${product.unit} байна` : 'Дууссан'}
              </span>
            </div>
            {product.brand && (
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Брэнд</span>
                <span className="text-sm font-semibold">{product.brand}</span>
              </div>
            )}
          </div>

          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-3 hover:bg-gray-100 transition-colors"><FiMinus /></button>
                <span className="w-12 text-center font-semibold font-mono">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="px-4 py-3 hover:bg-gray-100 transition-colors"><FiPlus /></button>
              </div>
              <span className="text-gray-400 text-sm">Нийт: ₮{(product.price * qty).toLocaleString()}</span>
            </div>
          )}

          <div className="flex gap-3">
            {product.stock > 0 ? (
              <button onClick={handleAdd} className="btn-primary flex items-center gap-2 flex-1 justify-center">
                <FiShoppingCart /> Сагсанд нэмэх
              </button>
            ) : (
              <Link to="/quote" className="btn-secondary flex-1 text-center">Үнийн санал авах</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
