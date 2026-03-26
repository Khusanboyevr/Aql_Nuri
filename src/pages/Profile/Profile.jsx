import React from 'react';
import { Package, LogOut, FileText, Settings, User as UserIcon, BookOpen } from 'lucide-react';
import { formatPrice } from '../../utils/mockData';
import styles from './Profile.module.css';

const MOCK_ORDERS = [
  {
    id: 'KUZ54921',
    date: '26 Mart, 2026',
    total: 105000,
    status: 'pending', // pending | checking | confirmed | delivered
    items: [
      { title: 'Atom Odatlar', qty: 1, price: 65000 },
      { title: 'Yetkazib berish', qty: 1, price: 20000 }
    ]
  },
  {
    id: 'KUZ10345',
    date: '10 Yanvar, 2026',
    total: 45000,
    status: 'delivered',
    items: [
      { title: 'Boy ota, kambag\'al ota', qty: 1, price: 45000 }
    ]
  }
];

const StatusBadge = ({ status }) => {
  const configs = {
    pending: { label: "To'lov kutilmoqda", color: 'var(--color-warning)', bg: 'rgba(255, 159, 10, 0.1)' },
    checking: { label: "To'lov tekshirilmoqda", color: 'var(--color-primary)', bg: 'var(--color-primary-light)' },
    confirmed: { label: "Tasdiqlangan", color: '#34C759', bg: '#E8F8EE' },
    delivered: { label: "Yetkazib berilgan", color: 'var(--color-text-secondary)', bg: 'var(--color-bg-main)' },
  };
  const conf = configs[status] || configs.pending;
  
  return (
    <span className={styles.statusBadge} style={{ color: conf.color, backgroundColor: conf.bg }}>
      {conf.label}
    </span>
  );
};

const Profile = () => {
  return (
    <div className={`container ${styles.profileContainer}`}>
      <div className={styles.profileHeader}>
        <div className={styles.userInfo}>
          <div className={styles.userAvatar}>
            <UserIcon size={40} />
          </div>
          <div>
            <h1 className={styles.userName}>Aliyev Vali</h1>
            <p className={styles.userPhone}>+998 90 123 45 67</p>
          </div>
        </div>
        <button className={`btn btn-outline ${styles.logoutBtn}`}>
          <LogOut size={18} /> Chiqish
        </button>
      </div>

      <div className={styles.grid}>
        {/* Sidebar */}
        <div className={styles.sidebar}>
          <nav className={styles.navMenu}>
            <a href="#orders" className={`${styles.navItem} ${styles.active}`}>
              <Package size={20} /> Buyurtmalarim
            </a>
            <a href="#settings" className={styles.navItem}>
              <Settings size={20} /> Sozlamalar
            </a>
            <a href="#wishlist" className={styles.navItem}>
              <BookOpen size={20} /> Saqlangan kitoblar
            </a>
          </nav>
        </div>

        {/* Content */}
        <div className={styles.content}>
          <h2 className={styles.sectionTitle}>Mening buyurtmalarim</h2>
          
          <div className={styles.ordersList}>
            {MOCK_ORDERS.map(order => (
              <div key={order.id} className={styles.orderCard}>
                <div className={styles.orderHeader}>
                  <div>
                    <h3 className={styles.orderId}>Buyurtma #{order.id}</h3>
                    <span className={styles.orderDate}>{order.date}</span>
                  </div>
                  <div className={styles.orderSummaryTop}>
                   <StatusBadge status={order.status} />
                   <strong className={styles.orderTotal}>{formatPrice(order.total)}</strong>
                  </div>
                </div>
                
                <div className={styles.orderItems}>
                  {order.items.map((item, index) => (
                    <div key={index} className={styles.orderItemRow}>
                      <span className={styles.orderItemTitle}>{item.qty}x {item.title}</span>
                      <span className={styles.orderItemPrice}>{formatPrice(item.price)}</span>
                    </div>
                  ))}
                </div>
                
                {order.status === 'pending' && (
                  <div className={styles.orderAction}>
                    <div className={styles.alertWarning}>
                      Siz to'lov skrinshotini yubormadingiz. Iltimos, Telegram orqali chekni yuboring.
                    </div>
                    <a href="https://t.me/KitobUzAdminBot" target="_blank" rel="noreferrer" className={`btn btn-primary ${styles.telegramSmallBtn}`}>
                      Telegramga o'tish
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
