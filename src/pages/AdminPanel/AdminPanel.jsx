import React, { useState, useEffect, useRef } from 'react';
import { 
  Package, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  Image as ImageIcon, 
  BookOpen, 
  Users, 
  DollarSign, 
  LogOut, 
  X, 
  AlertCircle, 
  Loader2, 
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import useAdminStore from '../../store/adminStore';
import { formatPrice } from '../../utils/mockData';
import styles from './AdminPanel.module.css';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const ImagePreview = ({ url }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const fallbackUrl = 'https://via.placeholder.com/150';

  useEffect(() => {
    if (url) {
      setLoading(true);
      setError(false);
    }
  }, [url]);

  return (
    <div className={styles.imagePreview}>
      {loading && url && <div className={styles.imageSkeleton} />}
      {url ? (
        <img
          src={error ? fallbackUrl : url}
          alt="Preview"
          className={styles.previewImg}
          style={{ display: loading ? 'none' : 'block' }}
          onLoad={() => {
            // Simulate slight delay for "premium" feel as requested
            setTimeout(() => setLoading(false), 300);
          }}
          onError={() => {
            setError(true);
            setLoading(false);
          }}
        />
      ) : (
        <div className={styles.imagePlaceholder} style={{ 
          height: '100%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          backgroundColor: '#f1f5f9',
          color: '#cbd5e1'
        }}>
          <ImageIcon size={32} />
        </div>
      )}
    </div>
  );
};

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('books'); 
  const { books, orders, addBook, editBook, deleteBook, updateOrderStatus, logout } = useAdminStore();
  const navigate = useNavigate();

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    price: '',
    image: ''
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
    toast.success('Tizimdan chiqdingiz');
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author || !formData.price || !formData.image) return;

    setIsSubmitting(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 800));

    const bookData = {
      ...formData,
      price: parseInt(formData.price)
    };

    if (editingBook) {
      editBook(editingBook.id, bookData);
      toast.success('Kitob tahrirlandi');
    } else {
      // Add sensible defaults for a real simulation feel
      const newBook = {
        ...bookData,
        inStock: true,
        rating: 5.0,
        reviewsCount: 0,
        description: `${formData.author} qalamiga mansub ${formData.title} asari endi sotuvda.`,
        category: 'Yangi',
        isTrending: true
      };
      addBook(newBook);
      toast.success('Yangi kitob qo\'shildi');
    }


    setIsSubmitting(false);
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Rostdan ham ushbu kitobni o\'chirmoqchimisiz?')) {
      deleteBook(id);
      toast.success('Kitob o\'chirildi');
    }
  };

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.adminLayout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>
            📚 KitobUz <span className={styles.adminTag}>Admin</span>
          </div>
        </div>
        
        <nav className={styles.navMenu}>
          <button 
            className={`${styles.navItem} ${activeTab === 'dashboard' ? styles.active : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <DollarSign size={20} /> Dashboard
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === 'books' ? styles.active : ''}`}
            onClick={() => setActiveTab('books')}
          >
            <BookOpen size={20} /> Kitoblar
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === 'orders' ? styles.active : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <Package size={20} /> Buyurtmalar
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === 'customers' ? styles.active : ''}`}
            onClick={() => setActiveTab('customers')}
          >
            <Users size={20} /> Mijozlar
          </button>
        </nav>
        
        <div className={styles.sidebarFooter}>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            <LogOut size={20} /> Chiqish
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <h2>
            {activeTab === 'books' ? 'Kitoblar bazasi' : 
             activeTab === 'orders' ? 'Buyurtmalar' : 
             activeTab === 'dashboard' ? 'Umumiy holat' : 'Mijozlar'}
          </h2>
          
          <div className={styles.headerActions}>
            <div className={styles.searchBox}>
              <Search size={18} className={styles.searchIcon} />
              <input 
                type="text" 
                placeholder="Qidirish..." 
                className={styles.searchInput} 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className={styles.adminProfile}>
              <div className={styles.avatar}>A</div>
              <span>Adminbek</span>
            </div>
          </div>
        </header>

        <div className={styles.contentArea}>
          {activeTab === 'books' && (
            <div className={styles.booksSection}>
              <div className={styles.sectionToolbar}>
                <h3>Barcha kitoblar ({books.length})</h3>
                <button className={`btn btn-primary ${styles.addBtn}`} onClick={openAddModal}>
                  <Plus size={18} /> Yangi qo'shish
                </button>
              </div>
              
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Muqova</th>
                      <th>Nomi & Muallif</th>
                      <th>Narxi</th>
                      <th>Amallar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBooks.length > 0 ? filteredBooks.map(book => (
                      <tr key={book.id}>
                        <td>
                          <img src={book.image} alt={book.title} className={styles.tdImg} onError={(e) => e.target.src = 'https://via.placeholder.com/150'} />
                        </td>
                        <td>
                          <div className={styles.tdTitle}>{book.title}</div>
                          <div className={styles.tdSubtitle}>{book.author}</div>
                        </td>
                        <td>{formatPrice(book.price)}</td>
                        <td>
                          <div className={styles.actionBtns}>
                            <button className={styles.actionBtnEdit} onClick={() => openEditModal(book)}><Edit2 size={16} /></button>
                            <button className={styles.actionBtnDelete} onClick={() => handleDelete(book.id)}><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="4" style={{ textAlign: 'center', padding: '60px', color: '#94a3b8' }}>
                          <ImageIcon size={48} style={{ opacity: 0.2, marginBottom: '12px' }} />
                          <p>Kitoblar topilmadi</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className={styles.ordersSection}>
               <div className={styles.sectionToolbar}>
                <h3>Buyurtmalar ro'yxati</h3>
              </div>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Mijoz</th>
                      <th>Sana</th>
                      <th>Summa</th>
                      <th>Holat</th>
                      <th>Amallar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id}>
                        <td><strong>#{order.id}</strong></td>
                        <td>
                          <div className={styles.tdTitle}>{order.customer}</div>
                          <div className={styles.tdSubtitle}>{order.phone}</div>
                        </td>
                        <td>{order.date}</td>
                        <td>{formatPrice(order.total)}</td>
                        <td>
                          <span className={`${styles.statusBadge} ${
                            order.status === 'confirmed' ? styles.statusActive : 
                            order.status === 'checking' ? styles.statusPending : styles.statusInactive
                          }`}>
                            {order.status === 'confirmed' ? 'Tasdiqlangan' : order.status === 'checking' ? 'Tekshirilmoqda' : 'Kutilmoqda'}
                          </span>
                        </td>
                        <td>
                          <div className={styles.actionBtns}>
                            <button 
                              className={`btn btn-outline ${styles.smBtn}`}
                              onClick={() => updateOrderStatus(order.id, 'confirmed')}
                              disabled={order.status === 'confirmed'}
                            >
                              Tasdiqlash
                            </button>
                            <button 
                              className={`btn btn-outline ${styles.smBtn}`}
                              onClick={() => updateOrderStatus(order.id, 'checking')}
                              disabled={order.status === 'checking'}
                            >
                              Tekshirish
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <div className={styles.dashboardSection}>
               <div className={styles.sectionToolbar}>
                <h3>Statistika</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
                <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                   <p style={{ color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Jami Kitoblar</p>
                   <h2 style={{ fontSize: '32px', margin: '8px 0 0' }}>{books.length}</h2>
                </div>
                <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                   <p style={{ color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Jami Buyurtmalar</p>
                   <h2 style={{ fontSize: '32px', margin: '8px 0 0' }}>{orders.length}</h2>
                </div>
                <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                   <p style={{ color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Kutilayotganlar</p>
                   <h2 style={{ fontSize: '32px', margin: '8px 0 0' }}>{orders.filter(o => o.status === 'waiting').length}</h2>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Book Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h2>{editingBook ? 'Kitobni tahrirlash' : 'Yangi kitob qo\'shish'}</h2>
              <button className={styles.closeBtn} onClick={() => setIsModalOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className={styles.modalBody}>
                <div className={styles.formGroup}>
                  <label>Kitob nomi</label>
                  <input
                    type="text"
                    required
                    className={styles.formInput}
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Muallif</label>
                  <input
                    type="text"
                    required
                    className={styles.formInput}
                    value={formData.author}
                    onChange={(e) => setFormData({...formData, author: e.target.value})}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Narxi (so'm)</label>
                  <input
                    type="number"
                    required
                    className={styles.formInput}
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Muqova URL</label>
                  <div className={styles.imageHandlingContainer}>
                    <input
                      type="url"
                      required
                      placeholder="https://example.com/book.jpg"
                      className={styles.formInput}
                      value={formData.image}
                      onChange={(e) => setFormData({...formData, image: e.target.value})}
                    />
                    <div className={styles.imagePreviewWrapper}>
                      <ImagePreview url={formData.image} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>
                          Jonli rasm ko'rinishi. Havola noto'g'ri bo'lsa yoki rasm yuklanmasa, standart muqova qo'llaniladi.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.modalFooter}>
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>
                  Bekor qilish
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  disabled={isSubmitting || !formData.image}
                >
                  {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : (editingBook ? 'Saqlash' : 'Qo\'shish')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
