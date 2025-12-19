import React, { useState, useMemo, useEffect } from 'react';
import { Search, ShoppingCart, TrendingDown, Award, Check, Plus, Minus, Store, Hash } from 'lucide-react';
import { MOCK_DRUGS, MOCK_WAREHOUSES } from '../services/mockData';
import { Drug, DrugOffer, User } from '../types';

interface DrugSearchProps {
  user: User;
  addToCart: (drug: Drug, offer: DrugOffer, warehouseName: string, quantity: number) => void;
}

export const DrugSearch: React.FC<DrugSearchProps> = ({ user, addToCart }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [expandedDrugId, setExpandedDrugId] = useState<string | null>(null);
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(searchQuery), 400);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const filteredDrugs = useMemo(() => {
    if (!debouncedQuery) return [];
    const lowerQ = debouncedQuery.toLowerCase();
    return MOCK_DRUGS.filter(d => d.tradeName.toLowerCase().includes(lowerQ) || d.scientificName.toLowerCase().includes(lowerQ));
  }, [debouncedQuery]);

  const getWarehouseDetails = (id: string) => MOCK_WAREHOUSES.find(w => w.id === id);

  const getBestDeal = (offers: DrugOffer[]) => {
    if (!offers || offers.length === 0) return null;
    return offers.reduce((prev, current) => (prev.discount > current.discount ? prev : current));
  };

  const handleQuantityChange = (key: string, val: number) => {
    if (val < 1) return;
    setQuantities(prev => ({ ...prev, [key]: val }));
  };

  const handleAddToCart = (drug: Drug, offer: DrugOffer) => {
    const warehouse = getWarehouseDetails(offer.warehouseId);
    const key = `${drug.id}-${offer.warehouseId}`;
    const qty = quantities[key] || 1;
    if (warehouse) {
      addToCart(drug, offer, warehouse.name, qty);
      setAddedItems(prev => ({ ...prev, [key]: true }));
      setTimeout(() => {
        setAddedItems(prev => ({ ...prev, [key]: false }));
        setQuantities(prev => ({ ...prev, [key]: 1 }));
      }, 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-teal-700 to-teal-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm"><Store className="w-8 h-8 text-teal-300" /></div>
            <div>
              <h2 className="text-2xl font-bold">واجهة الصيدلية</h2>
              <p className="text-teal-100 opacity-90">{user.name}</p>
            </div>
          </div>
          <div className="bg-white/10 px-5 py-3 rounded-xl border border-white/20">
            <span className="text-sm">كود الصيدلية: </span>
            <span className="font-mono font-bold">{user.id.toUpperCase()}</span>
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="relative">
          <input
            type="text"
            className="w-full pr-12 pl-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none text-lg"
            placeholder="ابحث عن دواء (كونكور، بانادول)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
        </div>
      </div>
      <div className="space-y-4">
        {filteredDrugs.map(drug => {
          const bestOffer = getBestDeal(drug.offers);
          const bestWarehouse = bestOffer ? getWarehouseDetails(bestOffer.warehouseId) : null;
          return (
            <div key={drug.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div onClick={() => setExpandedDrugId(expandedDrugId === drug.id ? null : drug.id)} className="p-5 cursor-pointer hover:bg-gray-50 flex flex-col md:flex-row gap-6 items-center">
                <div className="flex items-center gap-4 flex-1">
                  <div className="bg-teal-100 p-4 rounded-xl"><span className="font-bold text-teal-700 text-2xl">{drug.tradeName.charAt(0)}</span></div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-800">{drug.tradeName}</h3>
                    <p className="text-sm text-gray-500">{drug.scientificName}</p>
                  </div>
                </div>
                {bestOffer && (
                  <div className="bg-green-50 border border-green-100 rounded-lg p-3 flex justify-between items-center w-full md:w-auto md:min-w-[200px]">
                    <div>
                      <span className="text-xs text-green-700 font-bold block">أفضل عرض</span>
                      <span className="text-xs text-gray-500">{bestWarehouse?.name}</span>
                    </div>
                    <div className="text-left font-bold text-green-700">{bestOffer.discount}% خصم</div>
                  </div>
                )}
                <TrendingDown className={`transition-transform duration-300 ${expandedDrugId === drug.id ? 'rotate-180 text-teal-600' : 'text-gray-300'}`} />
              </div>
              {expandedDrugId === drug.id && (
                <div className="p-4 bg-gray-50 border-t border-gray-100">
                  <table className="w-full text-sm text-right">
                    <thead className="text-gray-600"><tr><th className="py-2">المخزن</th><th className="py-2">الخصم</th><th className="py-2">السعر</th><th className="py-2">الحالة</th><th className="py-2">شراء</th></tr></thead>
                    <tbody className="divide-y divide-gray-100">
                      {drug.offers.map((offer, idx) => {
                        const key = `${drug.id}-${offer.warehouseId}`;
                        const qty = quantities[key] || 1;
                        return (
                          <tr key={idx}>
                            <td className="py-3">{getWarehouseDetails(offer.warehouseId)?.name}</td>
                            <td className="py-3 font-bold text-green-600">{offer.discount}%</td>
                            <td className="py-3">{(offer.price * (1 - offer.discount / 100)).toFixed(2)} جم</td>
                            <td className="py-3"><span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">متاح</span></td>
                            <td className="py-3 flex gap-2 items-center">
                              <input type="number" value={qty} className="w-12 p-1 border rounded text-center" onChange={(e) => handleQuantityChange(key, parseInt(e.target.value) || 1)} />
                              <button onClick={() => handleAddToCart(drug, offer)} className={`p-2 rounded ${addedItems[key] ? 'bg-green-500 text-white' : 'bg-teal-600 text-white'}`}>
                                {addedItems[key] ? <Check size={16} /> : <ShoppingCart size={16} />}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};