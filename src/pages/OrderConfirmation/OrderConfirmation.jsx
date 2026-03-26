import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Send, FileText, Smartphone } from 'lucide-react';
import { formatPrice } from '../../utils/mockData';
import styles from './OrderConfirmation.module.css';

const OrderConfirmation = () => {
  const location = useLocation();
  const orderDetails = location.state || { orderId: 'KUZ54921', total: 105000 };

  return (
    <div className={`container ${styles.confirmationContainer}`}>
      <div className={styles.successCard}>
        <div className={styles.successIconBox}>
          <CheckCircle size={64} />
        </div>
        
        <h1 className={styles.title}>Buyurtma qabul qilindi!</h1>
        <p className={styles.subtitle}>
          Sizning <strong>{orderDetails.orderId}</strong> raqamli buyurtmangiz ro'yxatga olindi.
        </p>
        
        <div className={styles.orderSummary}>
          <div className={styles.summaryItem}>
            <span>Jami to'lov:</span>
            <strong>{formatPrice(orderDetails.total)}</strong>
          </div>
          <div className={styles.summaryItem}>
            <span>Holati:</span>
            <span className={styles.statusBadge}>To'lov kutilmoqda</span>
          </div>
        </div>
        
        <div className={styles.actionSteps}>
          <h2>To'lovni tasdiqlash uchun nima qilish kerak?</h2>
          
          <div className={styles.stepsList}>
            <div className={styles.step}>
              <div className={styles.stepNum}>1</div>
              <div className={styles.stepText}>
                <h4>To'lovni amalga oshiring</h4>
                <p>Belgilangan karta raqamiga kerakli summani tashlang.</p>
              </div>
            </div>
            
            <div className={styles.step}>
              <div className={styles.stepNum}>2</div>
              <div className={styles.stepText}>
                <h4>Skrinshot oling</h4>
                <p>To'lov muvaffaqiyatli amalga oshganini tasdiqlovchi skrinshot (chek) ni saqlang.</p>
              </div>
            </div>
            
            <div className={styles.step}>
              <div className={styles.stepNum}>3</div>
              <div className={styles.stepText}>
                <h4>Telegram botga yuboring</h4>
                <p>Skrinshotni bizning administrator botimizga yuboring va buyurtma tasdiqlanadi.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.telegramAction}>
          <a href="https://t.me/KitobUzAdminBot" target="_blank" rel="noreferrer" className={`btn ${styles.telegramBtn}`}>
            <Send size={20} /> Telegram orqali chekni yuborish
          </a>
        </div>
        
        <div className={styles.bottomLinks}>
          <Link to="/profile" className={`btn btn-outline ${styles.linkBtn}`}>
            <FileText size={18} /> Buyurtmalarim
          </Link>
          <Link to="/" className={`btn btn-primary ${styles.linkBtn}`}>
            Asosiy sahifa
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
