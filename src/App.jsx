import React, { useState } from 'react';
import { getInitialData, showFormattedDate } from './utils/index.js';
import NoteForm from './components/NoteForm.jsx';
import NoteSearch from './components/NoteSearch.jsx';
import NoteList from './components/NoteList.jsx';
import Header from './components/Header.jsx';

function App() {
  const [notes, setNotes] = useState(getInitialData());
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  // Filter notes based on search term
  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Separate active and archived notes
  const activeNotes = filteredNotes.filter(note => !note.archived);
  const archivedNotes = filteredNotes.filter(note => note.archived);

  // Add new note
  const addNote = (noteData) => {
    const newNote = {
      id: +new Date(),
      title: noteData.title,
      body: noteData.body,
      archived: false,
      createdAt: new Date().toISOString(),
    };
    setNotes([newNote, ...notes]);
  };

  // Delete note
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  // Archive/unarchive note
  const toggleArchive = (id) => {
    setNotes(notes.map(note => 
      note.id === id 
        ? { ...note, archived: !note.archived }
        : note
    ));
  };

  // Export notes as JSON
  const exportNotes = () => {
    const dataStr = JSON.stringify(notes, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `personal-notes-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  // Import notes from JSON
  const importNotes = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedNotes = JSON.parse(e.target.result);
          if (Array.isArray(importedNotes)) {
            setNotes(importedNotes);
          } else {
            alert('Format file tidak valid!');
          }
        } catch (error) {
          alert('Error membaca file: ' + error.message);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark-theme' : 'light-theme'}`}>
      <Header 
        darkMode={darkMode} 
        onToggleTheme={() => setDarkMode(!darkMode)}
        onExport={exportNotes}
        onImport={importNotes}
      />
      
      <main className="container">
        <div className="form-section">
          <h2>Tambah Catatan</h2>
          <NoteForm onAddNote={addNote} />
        </div>

        <div className="search-section">
          <NoteSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>

        <div className="notes-section">
          <div className="active-notes">
            <h2>Catatan Aktif ({activeNotes.length})</h2>
            <NoteList 
              notes={activeNotes} 
              onDelete={deleteNote}
              onToggleArchive={toggleArchive}
              emptyMessage="Tidak ada catatan aktif"
            />
          </div>

          <div className="archived-notes">
            <h2>Arsip ({archivedNotes.length})</h2>
            <NoteList 
              notes={archivedNotes} 
              onDelete={deleteNote}
              onToggleArchive={toggleArchive}
              emptyMessage="Tidak ada catatan diarsipkan"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;