import React from 'react';
import { showFormattedDate } from '../utils/index.js';

function NoteItem({ note, onDelete, onToggleArchive }) {
  const handleDelete = () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      onDelete(note.id);
    }
  };

  const handleToggleArchive = () => {
    onToggleArchive(note.id);
  };

  return (
    <div className="note-item">
      <div className="note-header">
        <h3 className="note-title">{note.title}</h3>
        <div className="note-actions">
          <button 
            className={`archive-btn ${note.archived ? 'unarchive' : 'archive'}`}
            onClick={handleToggleArchive}
            title={note.archived ? 'Pindahkan dari arsip' : 'Arsipkan'}
          >
            {note.archived ? '📂' : '📁'}
          </button>
          <button 
            className="delete-btn"
            onClick={handleDelete}
            title="Hapus catatan"
          >
            🗑️
          </button>
        </div>
      </div>
      <div className="note-date">
        {showFormattedDate(note.createdAt)}
      </div>
      <div className="note-body">
        {note.body}
      </div>
    </div>
  );
}

export default NoteItem;