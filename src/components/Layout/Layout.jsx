import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X, BookOpen } from 'lucide-react';

import { useCart } from '../../context/CartContext';
import styles from './Layout.module.css';

const Layout = () => {
  const { cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      <header className={styles.header}>
        <div className={`container ${styles.headerContainer}`}>
          <div className={styles.logoGroup}>
            <button className={styles.mobileMenuBtn} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoIcon}>📚</span>
              <span>KitobUz</span>
            </Link>
          </div>

          <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
            <Link to="/books" className={styles.navLink} onClick={() => setIsMobileMenuOpen(false)}>
              <BookOpen size={24} />
              <span className={styles.navText}>Kitoblar</span>
            </Link>

            <Link to="/profile" className={styles.navLink} onClick={() => setIsMobileMenuOpen(false)}>
              <User size={24} />
              <span className={styles.navText}>Profil</span>
            </Link>
            
            <button className={styles.cartBtn} onClick={() => {
              navigate('/cart');
              setIsMobileMenuOpen(false);
            }}>
              <ShoppingBag size={24} />
              {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
              <span className={styles.navText}>Savat</span>
            </button>
          </nav>

        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerGrid}`}>
          <div>
            <Link to="/" className={styles.logo}>
              <span>KitobUz</span>
            </Link>
            <p className={styles.footerText}>
              O'zbekistondagi eng yirik va ishonchli onlayn kitob do'koni. Barcha viloyatlarga tez yetkazib berish xizmati.
            </p>
          </div>
          <div>
            <h4 className={styles.footerTitle}>Kategoriyalar</h4>
            <ul className={styles.footerList}>
              <li><Link to="/">Badiiy adabiyot</Link></li>
              <li><Link to="/">Biznes</Link></li>
              <li><Link to="/">Bolalar uchun</Link></li>
            </ul>
          </div>
          <div>
            <h4 className={styles.footerTitle}>Ma'lumot</h4>
            <ul className={styles.footerList}>
              <li><Link to="/">Yetkazib berish</Link></li>
              <li><Link to="/">To'lov usullari</Link></li>
              <li><Link to="/">Biz haqimizda</Link></li>
            </ul>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} KitobUz. Barcha huquqlar himoyalangan.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
