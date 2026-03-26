import { create } from 'zustand';
import { mockBooks, mockOrders } from '../data/mockData';

const useStore = create((set) => ({
  user: null, // user object if logged in
  books: mockBooks,
  orders: mockOrders,

  // Auth actions
  login: (username, password) => {
    if (username === 'admin' && password === '12345') {
      const userData = { username: 'admin', name: 'Alisher' };
      localStorage.setItem('admin_user', JSON.stringify(userData));
      set({ user: userData });
      return true;
    }
    return false;
  },
  logout: () => {
    localStorage.removeItem('admin_user');
    set({ user: null });
  },
  restoreUser: () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('admin_user');
      if (stored) {
        set({ user: JSON.parse(stored) });
      }
    }
  },

  // Book actions
  addBook: (book) => set((state) => ({ 
    books: [...state.books, { ...book, id: Date.now() }] 
  })),
  editBook: (id, updatedBook) => set((state) => ({
    books: state.books.map((b) => (b.id === id ? { ...b, ...updatedBook } : b)),
  })),
  deleteBook: (id) => set((state) => ({
    books: state.books.filter((b) => b.id !== id),
  })),

  // Order actions
  updateOrderStatus: (id, status) => set((state) => ({
    orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
  })),
}));

export default useStore;
