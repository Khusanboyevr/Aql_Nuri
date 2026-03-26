import React, { useState } from 'react';
import useAdminStore from '../store/adminStore';
import toast from 'react-hot-toast';
import { Plus, Edit2, Trash2, X, Search, Image as ImageIcon } from 'lucide-react';

export default function AdminBooks() {
  const { books, addBook, editBook, deleteBook } = useAdminStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    price: '',
    image: ''
  });

  const openAddModal = () => {
    setEditingBook(null);
    setFormData({ title: '', author: '', price: '', image: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      price: book.price.toString(),
      image: book.image
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookData = {
      ...formData,
      price: parseInt(formData.price)
    };

    if (editingBook) {
      editBook(editingBook.id, bookData);
      toast.success('Kitob muvaffaqiyatli tahrirlandi');
    } else {
      addBook(bookData);
      toast.success('Yangi kitob qo\'shildi');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (confirm('Rostdan ham ushbu kitobni o\'chirmoqchimisiz?')) {
      deleteBook(id);
      toast.success('Kitob o\'chirildi');
    }
  };

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Kitoblar boshqaruvi</h1>
          <p className="text-slate-500 mt-2">Barcha kitoblarni ko'rish, qo'shish va tahrirlash.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-xl active:scale-[0.98]"
        >
          <Plus size={20} className="mr-2" />
          Yangi kitob qo'shish
        </button>
      </div>

      <div className="rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100">
           <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Kitob yoki muallifni qidirish..." 
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-xs font-bold uppercase tracking-wider text-slate-400">
                <th className="px-8 py-4">Kitob</th>
                <th className="px-8 py-4">Muallif</th>
                <th className="px-8 py-4">Narxi</th>
                <th className="px-8 py-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredBooks.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center text-slate-400">
                      <ImageIcon size={48} className="mb-4 opacity-20" />
                      <p>Kitoblar topilmadi</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredBooks.map((book) => (
                  <tr key={book.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-4">
                      <div className="flex items-center space-x-4">
                        <img 
                          src={book.image} 
                          alt={book.title} 
                          className="h-14 w-10 object-cover rounded shadow-sm"
                        />
                        <p className="font-bold text-slate-900">{book.title}</p>
                      </div>
                    </td>
                    <td className="px-8 py-4 font-medium text-slate-500">{book.author}</td>
                    <td className="px-8 py-4 font-black">
                      {book.price.toLocaleString()} so'm
                    </td>
                    <td className="px-8 py-4 text-right">
                      <div className="flex justify-end space-x-2">
                        <button 
                          onClick={() => openEditModal(book)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(book.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 p-6 sm:p-8">
              <h2 className="text-xl font-bold">{editingBook ? 'Kitobni tahrirlash' : 'Yangi kitob qo\'shish'}</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">Kitob nomi</label>
                <input
                  required
                  type="text"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">Muallif</label>
                <input
                  required
                  type="text"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                  value={formData.author}
                  onChange={(e) => setFormData({...formData, author: e.target.value})}
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">Narxi (so'm)</label>
                <input
                  required
                  type="number"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">Kitob muqovasi</label>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                      {formData.image ? (
                        <img src={formData.image} alt="Preview" className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-300">
                          <ImageIcon size={32} />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => document.getElementById('fileInput').click()}
                        className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                      >
                        Qurilmadan yuklash
                      </button>
                      <input
                        id="fileInput"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setFormData({ ...formData, image: reader.result });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      <p className="text-[10px] text-slate-400">PNG, JPG yoki WebP. Max 2MB.</p>
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">Yoki rasm havolasini (URL) kiriting</p>
                    <input
                      type="url"
                      placeholder="https://example.com/image.jpg"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                      value={formData.image && !formData.image.startsWith('data:') ? formData.image : ''}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 rounded-xl bg-slate-100 py-3.5 text-sm font-bold text-slate-600 transition hover:bg-slate-200"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 shadow-lg shadow-blue-100"
                >
                  {editingBook ? 'Saqlash' : 'Qo\'shish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
