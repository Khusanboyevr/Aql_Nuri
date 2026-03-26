import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Truck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import BookCard from '../../components/BookCard/BookCard';
import { categories } from '../../utils/mockData';
import useAdminStore from '../../store/adminStore';
import styles from './Home.module.css';

const Home = () => {
  const { books } = useAdminStore();
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const trendingBooks = [...books].reverse().slice(0, 4); // Show newest books first
  const discountedBooks = books.filter(b => b.price < 60000).slice(0, 4); 


  // Use real book images from store
  const heroBook1 = books[books.length - 1] || books[0]; 
  const heroBook2 = books[0];


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className={styles.homeWrapper}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={`container ${styles.heroContainer}`}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.heroContent}
          >
            <span className={styles.heroTag}>📚 O'zbekistonning №1 kitob do'koni</span>
            <h1 className={styles.heroTitle}>
              Bilim va ilhom —<br />bir joyda
            </h1>
            <p className={styles.heroSubtitle}>
              10,000+ ta kitob, eng yaxshi mualliflar va O'zbekistonning barcha hududlariga tez yetkazib berish.
              Xarid qiling, o'qing, rivojlaning.
            </p>
            <div className={styles.heroButtons}>
              <button
                className="btn btn-primary"
                onClick={() => document.getElementById('books-section').scrollIntoView({ behavior: 'smooth' })}
              >
                Kitoblarni ko'rish <ArrowRight size={18} />
              </button>
              <Link to="/profile" className="btn btn-outline" style={{ marginLeft: '12px' }}>
                Mening buyurtmalarim
              </Link>
            </div>

            <div className={styles.trustBadges}>
              <div className={styles.trustBadge}>
                <ShieldCheck size={20} className={styles.trustIcon} />
                <span>100% Xavfsiz to'lov</span>
              </div>
              <div className={styles.trustBadge}>
                <Truck size={20} className={styles.trustIcon} />
                <span>Barcha viloyatlarga yetkazish</span>
              </div>
              <div className={styles.trustBadge}>
                <Star size={20} className={styles.trustIcon} />
                <span>Original nusxalar kafolati</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.heroImageWrapper}
          >
            <div className={styles.heroImageComposition}>
              <Link to={`/product/${heroBook1.id}`}>
                <img
                  src={heroBook1.image}
                  alt={heroBook1.title}
                  className={styles.heroBook1}
                />
              </Link>
              <Link to={`/product/${heroBook2.id}`}>
                <img
                  src={heroBook2.image}
                  alt={heroBook2.title}
                  className={styles.heroBook2}
                />
              </Link>
              <div className={styles.heroFloatCard}>
                <div className={styles.heroFloatRating}>⭐ 4.9</div>
                <div className={styles.heroFloatText}>Yangi kitob!</div>
              </div>
              <div className={styles.heroGlow}></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className={styles.statsBanner}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>10,000+</span>
              <span className={styles.statLabel}>Kitob turlari</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>50,000+</span>
              <span className={styles.statLabel}>Mamnun xaridorlar</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>14</span>
              <span className={styles.statLabel}>Viloyatga yetkazish</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>1–3 kun</span>
              <span className={styles.statLabel}>Yetkazib berish muddati</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Kategoriyalar bo'yicha izlang</h2>
              <p className={styles.sectionSubtitle}>Qiziqishingizga mos yo'nalishni tanlang</p>
            </div>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className={styles.categoriesGrid}
          >
            {categories.map((cat) => (
              <motion.div key={cat.id} variants={itemVariants}>
                <div className={styles.categoryCard}>
                  <div className={styles.categoryIconPlaceholder} />
                  <h3 className={styles.categoryTitle}>{cat.label}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trending Books */}
      <section className={styles.sectionBg} id="books-section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>🔥 Ommabop kitoblar</h2>
              <p className={styles.sectionSubtitle}>Eng ko'p sotib olinayotgan kitoblar</p>
            </div>
            <Link to="/books" className={styles.viewAll}>Barchasini ko'rish <ArrowRight size={16} /></Link>
          </div>

          <div className={styles.booksGrid}>
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className={`skeleton ${styles.skeletonCard}`} />
              ))
            ) : (
              trendingBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Discounted Books */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>🏷️ Chegirmadagi kitoblar</h2>
              <p className={styles.sectionSubtitle}>Maxsus narxlarda eng yaxshi asarlar</p>
            </div>
            <Link to="/books" className={styles.viewAll}>Barchasini ko'rish <ArrowRight size={16} /></Link>
          </div>

          <div className={styles.booksGrid}>
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className={`skeleton ${styles.skeletonCard}`} />
              ))
            ) : (
              discountedBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Birinchi buyurtmangizga 10% chegirma!</h2>
            <p className={styles.ctaText}>
              Bugun xarid qiling va maxsus taklif bilan birinchi kitobingizni arzonroq oling.
            </p>
            <button
              className={`btn ${styles.ctaBtn}`}
              onClick={() => document.getElementById('books-section').scrollIntoView({ behavior: 'smooth' })}
            >
              Hoziroq boshlash <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
