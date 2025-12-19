import React from 'react';
import { FileText, CheckCircle } from 'lucide-react';
import { MOCK_ORDERS } from '../services/mockData';
import { User } from '../types';

export const PharmacyInvoices: React.FC<{user: User}> = ({ user }) => {
  const myOrders = MOCK_ORDERS.filter(o => o.pharmacyId === user.id);
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold flex items-center gap-2"><FileText className="text-teal-600" /> فواتيري السابقة</h2>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {myOrders.map(o => (
          <div key={o.id} className="p-6 border-b flex justify-between items-center">
            <div><p className="font-bold">{o.id}</p><p className="text-sm text-gray-500">{o.orderDate}</p></div>
            <div className="text-left"><p className="font-bold text-teal-700">{o.totalAmount} جم</p><span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">مكتمل</span></div>
          </div>
        ))}
      </div>
    </div>
  );
};