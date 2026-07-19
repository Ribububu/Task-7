import React from 'react';

// Functional Component using Props
export default function BookCard({ book, removeBook }) {
  return (
    <div className="book-card">
      {/* Book Cover */}
      <div 
        className="book-cover" 
        style={{ 
          backgroundImage: `url(${book.imageUrl})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          backgroundColor: '#ddd' // Fallback color while loading
        }}
      >
      </div>
      
      {/* Book Title */}
      <h3>{book.title}</h3>
      {/* Author */}
      <p>{book.author}</p>
      {/* Category */}
      <p style={{ fontStyle: 'italic', fontSize: '12px' }}>{book.category}</p>
      
      {/* Price */}
      <div className="price">${book.price.toFixed(2)}</div>
      
      {/* Rating */}
      <p style={{ fontSize: '14px', margin: '0 0 10px 0', color: '#e67e22' }}>
        {'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)}
      </p>

      <div className="card-actions">
        <button onClick={() => removeBook(book.id)}>Delete</button>
      </div>
    </div>
  );
}
