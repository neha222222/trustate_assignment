import { useState, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import './SearchBar.css';

function SearchBar({ value, onChange }) {
  const [inputValue, setInputValue] = useState(value);
  const debouncedValue = useDebounce(inputValue, 300);

  // Sync external value changes
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Trigger search on debounced value change
  useEffect(() => {
    if (debouncedValue !== value) {
      onChange(debouncedValue);
    }
  }, [debouncedValue, onChange, value]);

  const handleClear = () => {
    setInputValue('');
    onChange('');
  };

  return (
    <div className="search-bar">
      <div className="search-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
      </div>
      <input
        type="text"
        className="search-input"
        placeholder="Search by customer name or phone number..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        aria-label="Search transactions"
      />
      {inputValue && (
        <button 
          className="search-clear" 
          onClick={handleClear}
          aria-label="Clear search"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>
      )}
    </div>
  );
}

export default SearchBar;

