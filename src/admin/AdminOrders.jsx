import React, { useState } from 'react';
import useAdminStore from '../store/adminStore';
import toast from 'react-hot-toast';
import { 
  Package, 
  Calendar, 
  CreditCard, 
  Search,
  ChevronRight
} from 'lucide-react';

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useAdminStore();
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const handleStatusChange = (id, newStatus) => {
    updateOrderStatus(id, newStatus);
    toast.success(`Buyurtma holati "${newStatus}" ga o'zgartirildi`);
  };

  const filteredOrders = orders.filter(o => {
    const matchesFilter = filter === 'All' || o.status === filter;
    const matchesSearch = o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || o.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const statusColors = {
    'Waiting': 'bg-amber-50 text-amber-600 border-amber-100',
    'Checking': 'bg-blue-50 text-blue-600 border-blue-100',
    'Confirmed': 'bg-emerald-50 text-emerald-600 border-emerald-100',
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Buyurtmalar</h1>
          <p className="text-slate-500 mt-2">Mijozlardan kelgan barcha buyurtmalarni filtrlash va boshqarish.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Mijoz ismi yoki ID bo'yicha qidirish..." 
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 bg-white border border-slate-200 p-1.5 rounded-2xl overflow-x-auto">
          {['All', 'Waiting', 'Checking', 'Confirmed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
                filter === f 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {f === 'All' ? 'Hammasi' : f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-20 bg-white rounded-3xl border border-dashed border-slate-200 text-slate-400">
            <Package size={48} className="mb-4 opacity-20" />
            <p className="font-medium text-lg">Buyurtmalar topilmadi</p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div key={order.id} className="group relative bg-white border border-slate-100 rounded-3xl p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-slate-200/40">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-slate-400">
                    <Package size={28} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-slate-400">#{order.id}</span>
                      <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-black uppercase tracking-wider ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-black mt-1 text-slate-900">{order.customerName}</h3>
                    <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        {order.date}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CreditCard size={14} />
                        {order.totalPrice.toLocaleString()} so'm
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 min-w-[240px]">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Holatni o'zgartirish</p>
                  <div className="flex gap-2 p-1 bg-slate-50 rounded-2xl border border-slate-100">
                    <button 
                      onClick={() => handleStatusChange(order.id, 'Waiting')}
                      className={`flex-1 py-2 text-[10px] font-bold rounded-xl transition-all ${order.status === 'Waiting' ? 'bg-amber-500 text-white shadow-lg shadow-amber-200' : 'text-slate-500 hover:bg-white'}`}
                    >
                      Waiting
                    </button>
                    <button 
                      onClick={() => handleStatusChange(order.id, 'Checking')}
                      className={`flex-1 py-2 text-[10px] font-bold rounded-xl transition-all ${order.status === 'Checking' ? 'bg-blue-500 text-white shadow-lg shadow-blue-200' : 'text-slate-500 hover:bg-white'}`}
                    >
                      Checking
                    </button>
                    <button 
                      onClick={() => handleStatusChange(order.id, 'Confirmed')}
                      className={`flex-1 py-2 text-[10px] font-bold rounded-xl transition-all ${order.status === 'Confirmed' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' : 'text-slate-500 hover:bg-white'}`}
                    >
                      Confirmed
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-slate-100">
                 <div className="flex items-center justify-between">
                   <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-[70%]">
                      {order.books.map((book, idx) => (
                        <span key={idx} className="shrink-0 bg-slate-100 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 border border-slate-200 whitespace-nowrap">
                          {book}
                        </span>
                      ))}
                   </div>
                   <button className="flex items-center text-sm font-bold text-blue-600 hover:gap-2 transition-all">
                     Batafsil ko'rish <ChevronRight size={18} />
                   </button>
                 </div>
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
}
