import React, { useState } from 'react';

export default function BookModal({ closeModal, addBook }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Fantasy');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState('5');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !author || !price) {
      alert("Please fill everything");
      return;
    }
    
    addBook({
      title,
      author,
      category,
      price: parseFloat(price),
      rating: parseInt(rating),
      imageUrl: imageUrl || 'https://via.placeholder.com/150x200?text=No+Cover'
    });
    
    closeModal();
  };

  return (
    <div className="modal-bg">
      <div className="modal-box">
        <h2>Add a New Book</h2>
        <form onSubmit={handleSubmit}>
          
          <div className="form-field">
            <label>Title</label>
            <input type="text" placeholder="e.g. The Hobbit" value={title} onChange={e => setTitle(e.target.value)} />
          </div>

          <div className="form-field">
            <label>Author</label>
            <input type="text" placeholder="e.g. J.R.R. Tolkien" value={author} onChange={e => setAuthor(e.target.value)} />
          </div>

          <div className="form-field">
            <label>Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)}>
              <option value="Fantasy">Fantasy</option>
              <option value="Manga">Manga</option>
              <option value="History">History</option>
            </select>
          </div>

          <div className="form-field">
            <label>Price ($)</label>
            <input type="number" step="0.01" placeholder="15.99" value={price} onChange={e => setPrice(e.target.value)} />
          </div>

          <div className="form-field">
            <label>Rating (1-5)</label>
            <select value={rating} onChange={e => setRating(e.target.value)}>
              <option value="1">1 Star</option>
              <option value="2">2 Stars</option>
              <option value="3">3 Stars</option>
              <option value="4">4 Stars</option>
              <option value="5">5 Stars</option>
            </select>
          </div>

          <div className="form-field">
            <label>Cover Image URL</label>
            <input type="url" placeholder="https://..." value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={closeModal}>Cancel</button>
            <button type="submit" className="btn-primary">Save Book</button>
          </div>
        </form>
      </div>
    </div>
  );
}
