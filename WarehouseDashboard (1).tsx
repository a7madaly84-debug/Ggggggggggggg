import React from 'react';
import { DollarSign, ShoppingBag, FileCheck, TrendingUp } from 'lucide-react';
import { MOCK_ORDERS } from '../services/mockData';

export const WarehouseDashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div><p className="text-gray-500 text-sm">مبيعات اليوم</p><h3 className="text-2xl font-bold text-gray-800">45,200 جم</h3></div>
          <div className="p-3 bg-green-100 text-green-600 rounded-xl"><DollarSign size={24} /></div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div><p className="text-gray-500 text-sm">طلبات جديدة</p><h3 className="text-2xl font-bold text-gray-800">12 طلب</h3></div>
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><ShoppingBag size={24} /></div>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 font-bold text-gray-800">آخر الطلبات</div>
        <table className="w-full text-right text-sm">
          <thead className="bg-gray-50"><tr><th className="p-4">رقم الفاتورة</th><th className="p-4">الصيدلية</th><th className="p-4">الإجمالي</th><th className="p-4">الحالة</th></tr></thead>
          <tbody>
            {MOCK_ORDERS.map(o => (
              <tr key={o.id} className="border-t border-gray-50">
                <td className="p-4 font-bold">{o.id}</td>
                <td className="p-4">{o.pharmacyName}</td>
                <td className="p-4">{o.totalAmount} جم</td>
                <td className="p-4"><span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs">قيد المراجعة</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};