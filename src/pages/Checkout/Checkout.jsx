import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, CheckCircle, Smartphone } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/mockData';
import styles from './Checkout.module.css';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    region: 'Toshkent shahar',
    address: ''
  });

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, send order to backend here
    clearCart();
    navigate('/order-confirmation', { state: { orderId: `KUZ${Math.floor(10000 + Math.random() * 90000)}`, total: cartTotal + 20000 } });
  };

  const total = cartTotal + 20000;

  return (
    <div className={`container ${styles.checkoutContainer}`}>
      <h1 className={styles.pageTitle}>Rasmiylashtirish</h1>
      
      <div className={styles.grid}>
        <div className={styles.formSection}>
          <form id="checkout-form" onSubmit={handleSubmit}>
            
            {/* Delivery Info */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <MapPin className={styles.icon} size={24} />
                <h2>Yetkazib berish ma'lumotlari</h2>
              </div>
              
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Ism va Familiya</label>
                  <input type="text" id="name" name="name" required placeholder="Aliyev Vali" value={formData.name} onChange={handleChange} className={styles.input} />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="phone">Telefon raqam</label>
                  <input type="tel" id="phone" name="phone" required placeholder="+998 90 123 45 67" value={formData.phone} onChange={handleChange} className={styles.input} />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="region">Viloyat</label>
                  <select id="region" name="region" value={formData.region} onChange={handleChange} className={styles.input}>
                    <option value="Toshkent shahar">Toshkent shahar</option>
                    <option value="Toshkent viloyati">Toshkent viloyati</option>
                    <option value="Andijon viloyati">Andijon viloyati</option>
                    <option value="Buxoro viloyati">Buxoro viloyati</option>
                    <option value="Farg'ona viloyati">Farg'ona viloyati</option>
                    <option value="Jizzax viloyati">Jizzax viloyati</option>
                    <option value="Xorazm viloyati">Xorazm viloyati</option>
                    <option value="Namangan viloyati">Namangan viloyati</option>
                    <option value="Navoiy viloyati">Navoiy viloyati</option>
                    <option value="Qashqadaryo viloyati">Qashqadaryo viloyati</option>
                    <option value="Samarqand viloyati">Samarqand viloyati</option>
                    <option value="Sirdaryo viloyati">Sirdaryo viloyati</option>
                    <option value="Surxondaryo viloyati">Surxondaryo viloyati</option>
                    <option value="Qoraqalpog'iston Res.">Qoraqalpog'iston Res.</option>
                  </select>
                </div>
                
                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                  <label htmlFor="address">To'liq manzil</label>
                  <textarea id="address" name="address" required placeholder="Tuman, ko'cha, uy raqami va mo'ljal" value={formData.address} onChange={handleChange} className={styles.input} rows="3"></textarea>
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <CreditCard className={styles.icon} size={24} />
                <h2>To'lov usuli</h2>
              </div>
              
              <div className={styles.paymentManualBox}>
                <div className={styles.secureBadge}>
                  <CheckCircle size={16} /> Qo'lda to'lov (Manual)
                </div>
                <p className={styles.paymentInstructions}>
                  To'lovni amalga oshirish uchun quyidagi karta raqamiga pul o'tkazing va tasdiqlang.
                </p>
                
                <div className={styles.cardDetails}>
                  <div className={styles.bankName}>Humo yoki Uzcard</div>
                  <div className={styles.cardNumber}>8600 1234 5678 9012</div>
                  <div className={styles.cardOwner}>KARTA EGASI: KITOB UZ MCHJ</div>
                </div>
                
                <div className={styles.paymentApps}>
                  <div className={styles.payApp}><Smartphone size={18}/> Payme</div>
                  <div className={styles.payApp}><Smartphone size={18}/> Click</div>
                  <div className={styles.payApp}><Smartphone size={18}/> Uzum</div>
                </div>
                
                <div className={styles.alertWarning}>
                  <strong>Muhim:</strong> To'lov qilganingizdan so'ng, keyingi sahifada to'lov skrinshotini Telegram botimizga yuborishingiz kerak bo'ladi.
                </div>
              </div>
            </div>
            
          </form>
        </div>

        <div className={styles.summarySection}>
          <div className={styles.summaryCard}>
            <h2>Buyurtmangiz</h2>
            
            <div className={styles.orderItems}>
              {cartItems.map(item => (
                <div key={item.id} className={styles.orderItem}>
                  <img src={item.image} alt={item.title} className={styles.orderItemImg} />
                  <div className={styles.orderItemInfo}>
                    <p className={styles.orderItemTitle}>{item.title}</p>
                    <p className={styles.orderItemQty}>{item.quantity} dona x {formatPrice(item.price)}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className={styles.summaryRows}>
              <div className={styles.summaryRow}>
                <span>Mahsulotlar:</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Yetkazib berish:</span>
                <span>{formatPrice(20000)}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.summaryTotalRow}`}>
                <span>Jami to'lov:</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            
            <button 
              type="submit" 
              form="checkout-form"
              className={`btn btn-primary btn-block ${styles.submitBtn}`}
            >
              Buyurtma berish va to'lash
            </button>
            <p className={styles.termsText}>
              "Buyurtma berish" tugmasini bosish orqali siz ommaviy ofera shartlariga rozi bo'lasiz.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
