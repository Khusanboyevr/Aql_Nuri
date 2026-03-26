import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockBooks } from '../utils/mockData';

const useAdminStore = create(
  persist(
    (set) => ({
      // Auth State
      isAuthenticated: false, // Initial auth state
      user: null, // user object if logged in
      
      // Books State
      books: mockBooks.map(b => ({
        ...b, // Keep all existing fields (description, rating, category, etc.)
        id: b.id,
        title: b.title,
        author: b.author,
        price: b.price,
        image: b.image
      })),


      // Orders State
      orders: [
        { id: 'ORD001', customerName: 'Aliyev Vali', books: ['Atom Odatlar'], totalPrice: 45000, status: 'Waiting', date: '2026-03-26' },
        { id: 'ORD002', customerName: 'Aziza Rahimova', books: ['Sapiens', 'O\'tkan kunlar'], totalPrice: 107000, status: 'Checking', date: '2026-03-25' },
        { id: 'ORD003', customerName: 'Javohir Toshpulov', books: ['Boy ota, kambag\'al ota'], totalPrice: 38000, status: 'Confirmed', date: '2026-03-24' },
      ],

      // Auth Actions
      login: (username, password) => {
        if (username === 'admin' && password === '12345') {
          const userData = { username: 'admin', name: 'Alisher' };
          localStorage.setItem('admin_user', JSON.stringify(userData));
          set({ isAuthenticated: true, user: userData });
          return true;
        }
        return false;
      },
      
      logout: () => {
        localStorage.removeItem('admin_user');
        set({ isAuthenticated: false, user: null });
      },

      restoreUser: () => {
        if (typeof window !== 'undefined') {
          const stored = localStorage.getItem('admin_user');
          if (stored) {
            set({ isAuthenticated: true, user: JSON.parse(stored) });
          }
        }
      },

      // Books Actions
      addBook: (book) => set((state) => ({ 
        books: [...state.books, { ...book, id: Date.now().toString() }] 
      })),
      
      editBook: (id, updatedBook) => set((state) => ({
        books: state.books.map((b) => (b.id === id ? { ...b, ...updatedBook } : b)),
      })),
      
      deleteBook: (id) => set((state) => ({
        books: state.books.filter((b) => b.id !== id),
      })),

      // Orders Actions
      updateOrderStatus: (id, status) => set((state) => ({
        orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
      })),
    }),
    {
      name: 'kitobuz-admin-v2', // bumped version to force refresh with full fields
    }

  )
);

export default useAdminStore;

