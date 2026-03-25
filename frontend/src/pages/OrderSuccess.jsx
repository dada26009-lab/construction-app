// ─── ORDER SUCCESS ──────────────────────────────────────────────────────────
import { useSearchParams, Link } from 'react-router-dom';

export function OrderSuccess() {
  const [params] = useSearchParams();
  const id = params.get('id');
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <div className="text-6xl mb-6">🎉</div>
      <h1 className="font-display text-3xl font-bold uppercase text-dark-800 mb-3">Захиалга амжилттай!</h1>
      <p className="text-gray-600 mb-2">Захиалгын дугаар: <strong className="font-mono text-primary-700">{id}</strong></p>
      <p className="text-gray-500 text-sm mb-8">Та удахгүй бидний ажилтнаас холбоо барих болно.</p>
      <div className="flex gap-3 justify-center">
        <Link to={`/track/${id}`} className="btn-primary">Захиалга хянах</Link>
        <Link to="/" className="btn-secondary">Нүүр хуудас</Link>
      </div>
    </div>
  );
}

export default OrderSuccess;
