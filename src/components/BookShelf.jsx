import React from 'react';

export default function BookShelf({ books, toggleShelf }) {
  if (books.length === 0) {
    return <p>Your shelf is empty.</p>;
  }

  return (
    <div className="shelf-view">
      <h2>Books on My Shelf</h2>
      <ul className="shelf-list">
        {books.map(book => (
          <li key={book.id}>
            <div>
              <strong>{book.title}</strong>
              <span style={{ color: '#7f8c8d', marginLeft: '10px' }}>by {book.author}</span>
            </div>
            <button onClick={() => toggleShelf(book.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
