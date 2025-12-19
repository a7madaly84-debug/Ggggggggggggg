import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { api } from './api';
import { RegistrationRequest } from './types';

export const AdminDashboard: React.FC = () => {
  const [requests, setRequests] = useState<RegistrationRequest[]>([]);
  
  const loadData = async () => {
    const data = await api.admin.getRequests();
    setRequests(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAction = async (id: string, status: 'APPROVED' | 'REJECTED') => {
    await api.admin.processRequest(id, status);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800">إدارة طلبات التسجيل</h2>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {requests.filter(r => r.status === 'PENDING').map(req => (
          <div key={req.id} className="p-6 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="font-bold text-lg">{req.name}</h3>
              <p className="text-sm text-gray-500">
                {req.type === 'PHARMACY' ? 'صيدلية' : 'مخزن'} - {req.contactPhone}
              </p>
              <p className="text-xs text-gray-400 mt-1">{req.location}</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => handleAction(req.id, 'APPROVED')} 
                className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-green-700 transition-colors"
              >
                <CheckCircle size={18}/> قبول
              </button>
              <button 
                onClick={() => handleAction(req.id, 'REJECTED')} 
                className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-red-200 transition-colors"
              >
                <XCircle size={18}/> رفض
              </button>
            </div>
          </div>
        ))}
        {requests.filter(r => r.status === 'PENDING').length === 0 && (
          <div className="p-10 text-center text-gray-400">لا توجد طلبات معلقة</div>
        )}
      </div>
    </div>
  );
};