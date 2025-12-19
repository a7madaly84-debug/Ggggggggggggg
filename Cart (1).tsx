import React from 'react';
import { Trash2, Send, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  cartItems: CartItem[];
  removeFromCart: (id: string) => void;
  onSubmitOrder: (warehouseId: string) => void;
}

export const Cart: React.FC<CartProps> = ({ cartItems, removeFromCart, onSubmitOrder }) => {
  const grouped = cartItems.reduce((acc, item) => {
    if (!acc[item.warehouseId]) acc[item.warehouseId] = { name: item.warehouseName, items: [] };
    acc[item.warehouseId].items.push(item);
    return acc;
  }, {} as any);

  if (cartItems.length === 0) return <div className="text-center py-20 text-gray-400 font-bold"><ShoppingBag size={48} className="mx-auto opacity-10 mb-2"/>العربة فارغة</div>;

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      {Object.entries(grouped).map(([wid, group]: any) => (
        <div key={wid} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 p-4 font-bold border-b">{group.name}</div>
          <div className="p-4 space-y-4">
            {group.items.map((item: any) => (
              <div key={item.id} className="flex justify-between items-center">
                <div><h4 className="font-bold">{item.tradeName}</h4><p className="text-sm text-gray-500">الكمية: {item.quantity}</p></div>
                <div className="flex items-center gap-4">
                   <span className="font-bold text-teal-700">{ (item.price * (1 - item.discount/100) * item.quantity).toFixed(2) } جم</span>
                   <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600"><Trash2 size={18}/></button>
                </div>
              </div>
            ))}
            <button onClick={() => onSubmitOrder(wid)} className="w-full mt-4 bg-teal-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><Send size={18}/> إرسال الطلب للمخزن</button>
          </div>
        </div>
      ))}
    </div>
  );
};