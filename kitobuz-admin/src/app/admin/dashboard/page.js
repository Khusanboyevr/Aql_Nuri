'use client';
import useStore from '@/store/useStore';
import { 
  BookOpen, 
  Package, 
  Clock, 
  TrendingUp, 
  Search,
  MoreVertical,
  ChevronRight
} from 'lucide-react';

export default function Dashboard() {
  const { books, orders } = useStore();
  
  const totalBooks = books.length;
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'Waiting' || o.status === 'Checking').length;

  const stats = [
    { title: 'Jami kitoblar', value: totalBooks, icon: BookOpen, color: 'bg-blue-500', trend: '+12% kutilganidan' },
    { title: 'Jami buyurtmalar', value: totalOrders, icon: Package, color: 'bg-emerald-500', trend: '+5% o\'tgan haftadan' },
    { title: 'Kutilayotgan buyurtmalar', value: pendingOrders, icon: Clock, color: 'bg-amber-500', trend: '-2% kechagiga qaraganda' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Xush kelibsiz, Admin!</h1>
        <p className="text-slate-500 mt-2">Bugungi do'kon holati va statistikasi bilan tanishing.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.title} className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm border border-slate-100 transition-all hover:shadow-xl hover:shadow-slate-200/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">{stat.title}</p>
                <p className="mt-2 text-4xl font-black tracking-tight">{stat.value}</p>
              </div>
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${stat.color} text-white shadow-lg`}>
                <stat.icon size={28} />
              </div>
            </div>
            <div className="mt-6 flex items-center text-xs font-semibold">
              <span className={stat.trend.startsWith('+') ? 'text-emerald-500' : 'text-amber-500'}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders Section */}
      <div className="rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 p-8">
          <h2 className="text-xl font-bold">So'nggi buyurtmalar</h2>
          <button className="text-sm font-bold text-blue-600 hover:text-blue-700">Hammasini ko'rish</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-xs font-bold uppercase tracking-wider text-slate-400">
                <th className="px-8 py-4">ID</th>
                <th className="px-8 py-4">Mijoz</th>
                <th className="px-8 py-4">Kitoblar</th>
                <th className="px-8 py-4">Summa</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-5 text-sm font-bold text-slate-400">#{order.id}</td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-bold">{order.customerName}</p>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-sm text-slate-500">{order.books.join(', ')}</p>
                  </td>
                  <td className="px-8 py-5 text-sm font-black">
                    {order.totalPrice.toLocaleString()} so'm
                  </td>
                  <td className="px-8 py-5">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                      order.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' : 
                      order.status === 'Checking' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="invisible group-hover:visible p-2 text-slate-400 hover:text-slate-900 transition-all">
                      <ChevronRight size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
