import React, { useState } from 'react';
import { Pill, LogIn, UserPlus, Phone, Lock, Store, Building2 } from 'lucide-react';
import { RegistrationRequest } from '../types';

interface AuthPageProps {
  onLogin: (phone: string, pass: string) => void;
  onRegister: (data: Partial<RegistrationRequest>) => void;
  error?: string;
  successMsg?: string;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLogin, onRegister, error, successMsg }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState<'PHARMACY' | 'WAREHOUSE'>('PHARMACY');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) onLogin(phone, pass);
    else onRegister({ name, type, contactPhone: phone, password: pass, licenseNumber: 'TEMP-123', location: 'موقع غير محدد' });
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-teal-600 p-3 rounded-2xl text-white shadow-lg"><Pill size={32} /></div>
        <h1 className="text-3xl font-bold text-gray-800">Dawaa<span className="text-orange-500">Connect</span></h1>
      </div>
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden border border-gray-100">
        <div className="flex border-b border-gray-100">
          <button onClick={() => setIsLogin(true)} className={`flex-1 py-4 font-bold ${isLogin ? 'text-teal-600 border-b-2 border-teal-600 bg-teal-50/50' : 'text-gray-400'}`}>دخول</button>
          <button onClick={() => setIsLogin(false)} className={`flex-1 py-4 font-bold ${!isLogin ? 'text-teal-600 border-b-2 border-teal-600 bg-teal-50/50' : 'text-gray-400'}`}>تسجيل</button>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-bold text-center">{error}</div>}
          {successMsg && <div className="bg-green-50 text-green-600 p-3 rounded-xl text-sm font-bold text-center">{successMsg}</div>}
          {!isLogin && (
            <>
              <div className="flex gap-2">
                <button type="button" onClick={() => setType('PHARMACY')} className={`flex-1 p-2 rounded-xl border ${type === 'PHARMACY' ? 'bg-teal-50 border-teal-500' : 'border-gray-200'}`}>صيدلية</button>
                <button type="button" onClick={() => setType('WAREHOUSE')} className={`flex-1 p-2 rounded-xl border ${type === 'WAREHOUSE' ? 'bg-indigo-50 border-indigo-500' : 'border-gray-200'}`}>مخزن</button>
              </div>
              <input type="text" placeholder="اسم المنشأة" className="w-full p-3 border rounded-xl" value={name} onChange={e => setName(e.target.value)} required />
            </>
          )}
          <input type="tel" placeholder="رقم الهاتف" className="w-full p-3 border rounded-xl" value={phone} onChange={e => setPhone(e.target.value)} required />
          <input type="password" placeholder="كلمة المرور" className="w-full p-3 border rounded-xl" value={pass} onChange={e => setPass(e.target.value)} required />
          <button type="submit" className="w-full bg-teal-600 text-white py-3.5 rounded-xl font-bold hover:bg-teal-700 shadow-lg">
            {isLogin ? <><LogIn size={20} className="inline ml-2" /> دخول</> : <><UserPlus size={20} className="inline ml-2" /> تسجيل</>}
          </button>
        </form>
      </div>
    </div>
  );
};