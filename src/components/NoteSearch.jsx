import React from 'react';

function NoteSearch({ searchTerm, onSearchChange }) {
  const handleSearchChange = (e) => {
    onSearchChange(e.target.value);
  };

  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Cari catatan berdasarkan judul..."
          className="search-input"
        />
        {searchTerm && (
          <button
            className="clear-search"
            onClick={() => onSearchChange('')}
            title="Hapus pencarian"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

export default NoteSearch;