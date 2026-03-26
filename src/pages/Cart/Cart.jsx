import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/mockData';
import styles from './Cart.module.css';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <div className={styles.emptyCart}>
          <div className={styles.emptyIconBox}>
            <ShoppingBag size={48} />
          </div>
          <h2>Savatingiz bo'sh</h2>
          <p>Lekin buni to'g'irlash juda oson. O'zingiz qiziqqan kitoblarni toping va savatga qo'shing!</p>
          <Link to="/" className={`btn btn-primary ${styles.shoppingBtn}`}>
            Xaridni boshlash
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      <div className="container">
        <h1 className={styles.pageTitle}>Xaridlar savati</h1>
        
        <div className={styles.cartGrid}>
          {/* Cart Items List */}
          <div className={styles.cartItemsList}>
            {cartItems.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <Link to={`/product/${item.id}`} className={styles.itemImageWrapper}>
                  <img src={item.image} alt={item.title} className={styles.itemImage} />
                </Link>
                
                <div className={styles.itemDetails}>
                  <div className={styles.itemHeader}>
                    <Link to={`/product/${item.id}`}>
                      <h3 className={styles.itemTitle}>{item.title}</h3>
                    </Link>
                    <button 
                      className={styles.removeBtn} 
                      onClick={() => removeFromCart(item.id)}
                      title="O'chirish"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                  
                  <p className={styles.itemAuthor}>{item.author}</p>
                  
                  <div className={styles.itemBottomRow}>
                    <div className={styles.priceContainer}>
                      <span className={styles.itemPrice}>{formatPrice(item.price)}</span>
                      {item.oldPrice && <span className={styles.itemOldPrice}>{formatPrice(item.oldPrice)}</span>}
                    </div>
                    
                    <div className={styles.quantityControl}>
                      <button 
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus size={16} />
                      </button>
                      <span className={styles.qtyValue}>{item.quantity}</span>
                      <button 
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary Panel */}
          <div className={styles.summaryPanelWrapper}>
            <div className={styles.summaryPanel}>
              <h2>Buyurtma xulosasi</h2>
              
              <div className={styles.summaryRows}>
                <div className={styles.summaryRow}>
                  <span>Mahsulotlar ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} ta):</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Yetkazib berish (taxminiy):</span>
                  <span>{formatPrice(20000)}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.summaryTotalRow}`}>
                  <span>Jami to'lov:</span>
                  <span>{formatPrice(cartTotal + 20000)}</span>
                </div>
              </div>
              
              <button 
                className={`btn btn-primary btn-block ${styles.checkoutBtn}`}
                onClick={() => navigate('/checkout')}
              >
                Rasmiylashtirishga o'tish <ArrowRight size={20} />
              </button>
              
              <div className={styles.securityNote}>
                So'nggi qadamda to'lov usulini tanlaysiz. 
                Sizning ma'lumotlaringiz xavfsizligi ta'minlangan.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
