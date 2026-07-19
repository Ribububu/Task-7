import React, { useState, useEffect } from 'react';
import BookCard from './components/BookCard';
import BookModal from './components/BookModal';

const DEFAULT_BOOKS = [
  { 
    id: 1, 
    title: "How to Train Your Dragon", 
    author: "Cressida Cowell", 
    category: "Fantasy", 
    price: 12.99, 
    rating: 5, 
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780316737371-L.jpg"
  },
  { 
    id: 2, 
    title: "A Game of Thrones", 
    author: "George R. R. Martin", 
    category: "Fantasy", 
    price: 18.99, 
    rating: 4, 
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780553103540-L.jpg"
  },
  { 
    id: 3, 
    title: "Harry Potter and the Sorcerer's Stone", 
    author: "J.K. Rowling", 
    category: "Fantasy", 
    price: 15.99, 
    rating: 5, 
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg"
  },
  { 
    id: 4, 
    title: "Dragon Ball Z, Vol. 1", 
    author: "Akira Toriyama", 
    category: "Manga", 
    price: 9.99, 
    rating: 5, 
    imageUrl: "https://covers.openlibrary.org/b/isbn/9781569319307-L.jpg"
  }
];

export default function App() {
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('library_no_shelf');
    if (saved) {
      return JSON.parse(saved);
    }
    return DEFAULT_BOOKS;
  });

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('library_no_shelf', JSON.stringify(books));
  }, [books]);

  const handleAddBook = (newBook) => {
    const nextId = Math.random();
    setBooks([...books, { ...newBook, id: nextId }]);
  };

  const removeBook = (id) => {
    setBooks(books.filter(b => b.id !== id));
  };
  
  const filteredBooks = books.filter(book => {
    return book.title.toLowerCase().includes(search.toLowerCase()) && 
           (category === 'all' || book.category === category);
  });

  const totalValue = books.reduce((sum, b) => sum + b.price, 0);

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1>Book Library</h1>
          <div className="stats">
            Total Books: {books.length} &bull; Total Value: ${totalValue.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="filters">
        <input type="text" placeholder="Search title..." value={search} onChange={(e) => setSearch(e.target.value)} />
        
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Manga">Manga</option>
          <option value="History">History</option>
        </select>

        <button className="btn-primary" style={{ marginLeft: 'auto' }} onClick={() => setIsModalOpen(true)}>+ Add Book</button>
      </div>

      <div className="books-grid">
        {filteredBooks.map(book => (
          <BookCard key={book.id} book={book} removeBook={removeBook} />
        ))}
      </div>

      {isModalOpen && <BookModal closeModal={() => setIsModalOpen(false)} addBook={handleAddBook} />}
    </div>
  );
}
