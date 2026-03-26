import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookCard from '../../components/BookCard/BookCard';
import { categories } from '../../utils/mockData';
import useAdminStore from '../../store/adminStore';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import styles from './Books.module.css';

const Books = () => {
  const { books } = useAdminStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchInput = searchParams.get('q') || '';
  const categoryId = searchParams.get('cat') || 'all';

  const [searchQuery, setSearchQuery] = useState(searchInput);
  const [selectedCategory, setSelectedCategory] = useState(categoryId);

  useEffect(() => {
    setSearchQuery(searchInput);
    setSelectedCategory(categoryId);
  }, [searchInput, categoryId]);

  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [books, searchQuery, selectedCategory]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    setSearchParams(prev => {
      if (val) prev.set('q', val);
      else prev.delete('q');
      return prev;
    });
  };

  const handleCategorySelect = (id) => {
    setSelectedCategory(id);
    setSearchParams(prev => {
      if (id !== 'all') prev.set('cat', id);
      else prev.delete('cat');
      return prev;
    });
  };

  return (
    <div className={styles.booksPage}>
      <div className="container">
        <header className={styles.header}>
          <div className={styles.headerTitle}>
            <h1>Barcha kitoblar</h1>
            <p>{filteredBooks.length} ta kitob topildi</p>
          </div>
        </header>

        <div className={styles.filterSection}>
          <div className={styles.searchContainer}>
            <Search className={styles.searchIcon} size={20} />
            <input 
              type="text" 
              placeholder="Kitob yoki muallif nomi..." 
              value={searchQuery}
              onChange={handleSearchChange}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.categories}>
            <button 
              className={`${styles.catBtn} ${selectedCategory === 'all' ? styles.active : ''}`}
              onClick={() => handleCategorySelect('all')}
            >
              Hammasi
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id} 
                className={`${styles.catBtn} ${selectedCategory === cat.label ? styles.active : ''}`}
                onClick={() => handleCategorySelect(cat.label)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.booksGrid}>
          {filteredBooks.length > 0 ? (
            filteredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))
          ) : (
            <div className={styles.emptyState}>
              <Search size={48} />
              <h3>Hech narsa topilmadi</h3>
              <p>Qidiruv so'zini o'zgartirib ko'ring yoki boshqa kategoriyani tanlang.</p>
              <button className="btn btn-outline" onClick={() => {
                setSearchParams({});
                setSearchQuery('');
                setSelectedCategory('all');
              }}>
                Filtrni tozalash
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Books;
