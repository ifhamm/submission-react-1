import React, { useRef } from 'react';

function Header({ darkMode, onToggleTheme, onExport, onImport }) {
  const fileInputRef = useRef(null);

  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    onImport(e);
    // Reset input value so same file can be imported again
    e.target.value = '';
  };

  return (
    <header className="app-header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>📝 Personal Notes</h1>
            <p>Aplikasi catatan pribadi yang simpel dan elegan</p>
          </div>
          
          <div className="header-actions">
            <button 
              className="action-btn export-btn"
              onClick={onExport}
              title="Ekspor catatan ke file JSON"
            >
              📥 Ekspor
            </button>
            
            <button 
              className="action-btn import-btn"
              onClick={handleImportClick}
              title="Impor catatan dari file JSON"
            >
              📤 Impor
            </button>
            
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            
            <button 
              className={`action-btn theme-toggle ${darkMode ? 'dark' : 'light'}`}
              onClick={onToggleTheme}
              title={darkMode ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;