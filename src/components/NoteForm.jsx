import React, { useState } from 'react';

function NoteForm({ onAddNote }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const maxTitleLength = 50;

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    if (newTitle.length <= maxTitleLength) {
      setTitle(newTitle);
    }
  };

  const handleBodyChange = (e) => {
    setBody(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (title.trim() === '' || body.trim() === '') {
      alert('Harap isi judul dan isi catatan!');
      return;
    }

    onAddNote({
      title: title.trim(),
      body: body.trim()
    });

    // Reset form
    setTitle('');
    setBody('');
  };

  const remainingChars = maxTitleLength - title.length;

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Judul Catatan</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={handleTitleChange}
          placeholder="Masukkan judul catatan..."
          className="form-input"
          required
        />
        <div className={`char-counter ${remainingChars < 10 ? 'warning' : ''}`}>
          Sisa karakter: {remainingChars}
        </div>
      </div>
      
      <div className="form-group">
        <label htmlFor="body">Isi Catatan</label>
        <textarea
          id="body"
          value={body}
          onChange={handleBodyChange}
          placeholder="Masukkan isi catatan..."
          className="form-textarea"
          rows="6"
          required
        ></textarea>
      </div>
      
      <button type="submit" className="submit-btn">
         Tambah Catatan
      </button>
    </form>
  );
}

export default NoteForm;