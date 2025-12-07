import { useState, useRef, useEffect } from 'react';
import './MultiSelect.css';

function MultiSelect({ label, options, selected, onChange, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(option =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggleOption = (option) => {
    if (selected.includes(option)) {
      onChange(selected.filter(item => item !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const handleSelectAll = () => {
    if (selected.length === options.length) {
      onChange([]);
    } else {
      onChange([...options]);
    }
  };

  const displayValue = selected.length === 0 
    ? placeholder 
    : selected.length === 1 
      ? selected[0]
      : `${selected.length} selected`;

  return (
    <div className="filter-group">
      <label className="filter-label">{label}</label>
      <div className="multi-select" ref={dropdownRef}>
        <button
          type="button"
          className={`multi-select-trigger ${isOpen ? 'open' : ''} ${selected.length > 0 ? 'has-value' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <span className="trigger-text">{displayValue}</span>
          <svg 
            className={`trigger-icon ${isOpen ? 'open' : ''}`} 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>

        {isOpen && (
          <div className="multi-select-dropdown">
            {options.length > 5 && (
              <div className="dropdown-search">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  autoFocus
                />
              </div>
            )}
            
            <div className="dropdown-header">
              <button 
                type="button"
                className="select-all-btn"
                onClick={handleSelectAll}
              >
                {selected.length === options.length ? 'Deselect All' : 'Select All'}
              </button>
            </div>

            <div className="dropdown-options" role="listbox">
              {filteredOptions.length === 0 ? (
                <div className="no-options">No options found</div>
              ) : (
                filteredOptions.map(option => (
                  <label 
                    key={option} 
                    className={`dropdown-option ${selected.includes(option) ? 'selected' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={selected.includes(option)}
                      onChange={() => handleToggleOption(option)}
                    />
                    <span className="checkbox-custom">
                      {selected.includes(option) && (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      )}
                    </span>
                    <span className="option-label">{option}</span>
                  </label>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MultiSelect;

