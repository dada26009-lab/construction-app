import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FiShoppingCart, FiPackage } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image, unit: product.unit });
    toast.success(`${product.name} сагсанд нэмэгдлээ!`);
  };

  const inStock = (product.stock || 0) > 0;

  return (
    <Link to={`/products/${product.id}`} className="card group block">
      <div className="relative overflow-hidden bg-gray-100 aspect-square">
        {product.image
          ? <img src={product.image} alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          : <div className="w-full h-full flex items-center justify-center text-gray-300">
              <FiPackage size={48} />
            </div>
        }
        {product.discount > 0 && (
          <span className="absolute top-2 left-2 badge bg-primary-600 text-white">
            -{product.discount}%
          </span>
        )}
        {!inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="badge bg-gray-800 text-gray-200 text-sm px-3 py-1.5">Дууссан</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="text-xs text-primary-600 font-semibold uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="font-display text-base font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-primary-700 transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="font-display text-xl font-bold text-primary-700">
              ₮{product.price?.toLocaleString()}
            </span>
            <span className="text-gray-400 text-xs ml-1">/ {product.unit || 'ш'}</span>
          </div>

          {inStock && (
            <button onClick={handleAdd}
              className="flex items-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white
                         text-sm font-semibold px-3 py-2 rounded-lg transition-all active:scale-95">
              <FiShoppingCart size={14} />
              Нэмэх
            </button>
          )}
        </div>

        {inStock && (
          <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block"></span>
            Нөөцтэй ({product.stock} {product.unit})
          </p>
        )}
      </div>
    </Link>
  );
}
