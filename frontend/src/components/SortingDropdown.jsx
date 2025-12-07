import { useState, useRef, useEffect } from 'react';
import './SortingDropdown.css';

const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Date (Newest First)', sortBy: 'date', sortOrder: 'desc' },
  { value: 'date-asc', label: 'Date (Oldest First)', sortBy: 'date', sortOrder: 'asc' },
  { value: 'quantity-desc', label: 'Quantity (High to Low)', sortBy: 'quantity', sortOrder: 'desc' },
  { value: 'quantity-asc', label: 'Quantity (Low to High)', sortBy: 'quantity', sortOrder: 'asc' },
  { value: 'customerName-asc', label: 'Customer Name (A–Z)', sortBy: 'customerName', sortOrder: 'asc' },
  { value: 'customerName-desc', label: 'Customer Name (Z–A)', sortBy: 'customerName', sortOrder: 'desc' }
];

function SortingDropdown({ sortBy, sortOrder, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentValue = `${sortBy}-${sortOrder}`;
  const currentOption = SORT_OPTIONS.find(opt => opt.value === currentValue) || SORT_OPTIONS[0];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    onChange(option.sortBy, option.sortOrder);
    setIsOpen(false);
  };

  return (
    <div className="sorting-dropdown" ref={dropdownRef}>
      <button
        type="button"
        className={`sort-trigger ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 16 4 4 4-4"/>
          <path d="M7 20V4"/>
          <path d="m21 8-4-4-4 4"/>
          <path d="M17 4v16"/>
        </svg>
        <span className="sort-label">Sort:</span>
        <span className="sort-value">{currentOption.label}</span>
        <svg 
          className={`sort-chevron ${isOpen ? 'open' : ''}`}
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
        <div className="sort-dropdown-menu" role="listbox">
          {SORT_OPTIONS.map(option => (
            <button
              key={option.value}
              type="button"
              className={`sort-option ${option.value === currentValue ? 'selected' : ''}`}
              onClick={() => handleSelect(option)}
              role="option"
              aria-selected={option.value === currentValue}
            >
              {option.label}
              {option.value === currentValue && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SortingDropdown;

