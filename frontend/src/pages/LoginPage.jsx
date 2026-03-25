import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MdConstruction } from 'react-icons/md';

export default function LoginPage() {
  const { user, loginWithFacebook } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { if (user) navigate('/'); }, [user]);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="bg-dark-900 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <MdConstruction className="text-primary-500 text-3xl" />
          </div>
          <h1 className="font-display text-3xl font-bold uppercase text-dark-800 mb-2">БудМат</h1>
          <p className="text-gray-500 text-sm">Нэвтэрч захиалга өгнө үү</p>
        </div>

        <div className="card p-8">
          <button onClick={loginWithFacebook}
            className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700
                       text-white font-semibold py-3.5 rounded-xl transition-all active:scale-95 shadow-md">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Facebook-ээр нэвтрэх
          </button>
          <p className="text-center text-gray-400 text-xs mt-4">
            Нэвтэрснээр үйлчилгээний нөхцлийг зөвшөөрнө.
          </p>
        </div>
      </div>
    </div>
  );
}
