import React from 'react';
import { MOCK_MARKET_ITEMS } from './mockData';
import { MapPin, Tag, Phone } from 'lucide-react';

export const Marketplace: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-bold">سوق الرواكد</h2>
        <button className="bg-orange-500 text-white px-6 py-2 rounded-xl font-bold">+ عرض صنف للبيع</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_MARKET_ITEMS.map(item => (
          <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
            <div className="h-40 bg-gray-100 flex items-center justify-center text-gray-400 font-bold">صورة الدواء</div>
            <div className="p-5 flex-1">
              <h3 className="text-xl font-bold">{item.tradeName}</h3>
              <p className="text-sm text-gray-500 my-2">{item.description}</p>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2"><Tag size={16} /> السعر: <span className="font-bold text-teal-700">{item.sellingPrice} جم</span></div>
                <div className="flex items-center gap-2"><MapPin size={16} /> {item.location}</div>
              </div>
              <button className="w-full mt-4 bg-teal-600 text-white py-2 rounded-lg flex items-center justify-center gap-2"><Phone size={16} /> تواصل الآن</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};