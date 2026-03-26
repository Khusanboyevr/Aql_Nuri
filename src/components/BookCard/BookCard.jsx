import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/mockData';
import styles from './BookCard.module.css';

const BookCard = ({ book }) => {
  const { addToCart } = useCart();

  return (
    <div className={styles.card}>
      <Link to={`/product/${book.id}`} className={styles.imageWrapper}>
        <img src={book.image} alt={book.title} className={styles.image} loading="lazy" />
        {book.oldPrice && <div className={styles.badgeDiscount}>Chegirma</div>}
        {!book.inStock && <div className={styles.badgeOut}>Sotuvda yo'q</div>}
      </Link>
      
      <div className={styles.content}>
        <div className={styles.rating}>
          <Star className={styles.starIcon} size={14} fill="currentColor" />
          <span>{book.rating}</span>
          <span className={styles.reviews}>({book.reviewsCount})</span>
        </div>
        
        <Link to={`/product/${book.id}`}>
          <h3 className={styles.title} title={book.title}>{book.title}</h3>
        </Link>
        <p className={styles.author}>{book.author}</p>
        
        <div className={styles.bottomRow}>
          <div className={styles.priceContainer}>
            <span className={styles.price}>{formatPrice(book.price)}</span>
            {book.oldPrice && <span className={styles.oldPrice}>{formatPrice(book.oldPrice)}</span>}
          </div>
          <button 
            className={`${styles.cartBtn} ${!book.inStock ? styles.disabled : ''}`}
            onClick={() => book.inStock && addToCart(book)}
            disabled={!book.inStock}
            aria-label="Savatga qo'shish"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
