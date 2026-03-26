import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ArrowLeft, ShoppingCart, Truck, ShieldCheck, Heart } from 'lucide-react';
import { mockComments, formatPrice } from '../../utils/mockData';
import { useCart } from '../../context/CartContext';
import useAdminStore from '../../store/adminStore';
import styles from './ProductDetails.module.css';


const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [book, setBook] = useState(null);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const { books } = useAdminStore();

  useEffect(() => {
    // Simulate API fetch delay
    const timer = setTimeout(() => {
      const foundBook = books.find(b => b.id === id);
      const foundComments = mockComments.filter(c => c.bookId === id);
      setBook(foundBook);
      setComments(foundComments);
      setIsLoading(false);
      window.scrollTo(0, 0);
    }, 500);
    return () => clearTimeout(timer);
  }, [id, books]);


  if (isLoading) {
    return (
      <div className="container" style={{ paddingTop: '40px' }}>
        <div className={`skeleton ${styles.skeletonHero}`} />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="container" style={{ paddingTop: '80px', textAlign: 'center' }}>
        <h2>Kitob topilmadi</h2>
        <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/')}>
          Bosh sahifaga qaytish
        </button>
      </div>
    );
  }

  return (
    <div className={styles.productWrapper}>
      <div className="container">
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          <ArrowLeft size={20} /> Orqaga
        </button>

        <div className={styles.productGrid}>
          {/* Image Gallery Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={styles.imageColumn}
          >
            <div className={styles.mainImageWrapper}>
              <img src={book.image} alt={book.title} className={styles.mainImage} />
              {!book.inStock && <div className={styles.badgeOut}>Sotuvda yo'q</div>}
              {book.oldPrice && <div className={styles.badgeDiscount}>Chegirma</div>}
            </div>
          </motion.div>

          {/* Details Column */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={styles.detailsColumn}
          >
            <div className={styles.ratingRow}>
              <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map(star => (
                   <Star key={star} size={16} fill={star <= Math.round(book.rating) ? 'var(--color-warning)' : 'none'} color={star <= Math.round(book.rating) ? 'var(--color-warning)' : 'var(--color-border)'} />
                ))}
              </div>
              <span className={styles.ratingText}>{book.rating} ({book.reviewsCount} baho)</span>
            </div>

            <h1 className={styles.title}>{book.title}</h1>
            <p className={styles.author}>Muallif: <span>{book.author}</span></p>

            <div className={styles.priceSection}>
              <div className={styles.prices}>
                <span className={styles.price}>{formatPrice(book.price)}</span>
                {book.oldPrice && <span className={styles.oldPrice}>{formatPrice(book.oldPrice)}</span>}
              </div>
            </div>

            <div className={styles.actionsBox}>
              <button 
                className={`btn btn-primary btn-block ${styles.addToCartBtn}`}
                disabled={!book.inStock}
                onClick={() => {
                  addToCart(book);
                  navigate('/cart');
                }}
              >
                <ShoppingCart size={20} /> 
                {book.inStock ? "Savatga qo'shish" : "Sotuvda yo'q"}
              </button>
              <button className={`btn btn-outline ${styles.wishlistBtn}`}>
                <Heart size={20} />
              </button>
            </div>

            <div className={styles.infoCards}>
              <div className={styles.infoCard}>
                <Truck className={styles.infoIcon} size={24} />
                <div>
                  <h4>O'zbekiston bo'ylab yetkazib berish</h4>
                  <p>1-3 ish kuni ichida</p>
                </div>
              </div>
              <div className={styles.infoCard}>
                <ShieldCheck className={styles.infoIcon} size={24} />
                <div>
                  <h4>100% Xavfsiz to'lov</h4>
                  <p>Karta orqali xavfsiz to'lov (Click, Payme, Uzum)</p>
                </div>
              </div>
            </div>

            <div className={styles.descriptionBox}>
              <h3>Kitob haqida</h3>
              <p>{book.description}</p>
            </div>
          </motion.div>
        </div>

        {/* Comments Section */}
        <div className={styles.commentsSection}>
          <h2 className={styles.sectionTitle}>Mijozlar fikrlari ({comments.length})</h2>
          
          {comments.length === 0 ? (
            <div className={styles.emptyComments}>
              <p>Hozircha izohlar yo'q. Birinchi bo'lib izoh qoldiring!</p>
            </div>
          ) : (
            <div className={styles.commentsList}>
              {comments.map(comment => (
                <div key={comment.id} className={styles.commentCard}>
                  <div className={styles.commentHeader}>
                    <div className={styles.commentUser}>
                      <div className={styles.userAvatar}>{comment.user.charAt(0)}</div>
                      <div>
                        <h4>{comment.user}</h4>
                        <span className={styles.commentDate}>{comment.date}</span>
                      </div>
                    </div>
                    <div className={styles.stars}>
                      {[1, 2, 3, 4, 5].map(star => (
                         <Star key={star} size={14} fill={star <= comment.rating ? 'var(--color-warning)' : 'none'} color={star <= comment.rating ? 'var(--color-warning)' : 'var(--color-border)'} />
                      ))}
                    </div>
                  </div>
                  <p className={styles.commentText}>{comment.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
