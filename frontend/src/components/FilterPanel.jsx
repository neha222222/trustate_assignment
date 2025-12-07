import { useState } from 'react';
import MultiSelect from './MultiSelect';
import './FilterPanel.css';

function FilterPanel({ filters, filterOptions, onChange, onClear, hasActiveFilters }) {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleMultiSelectChange = (field, values) => {
    onChange({ [field]: values });
  };

  const handleRangeChange = (field, value) => {
    onChange({ [field]: value });
  };

  const activeFilterCount = [
    filters.regions.length,
    filters.genders.length,
    filters.categories.length,
    filters.tags.length,
    filters.paymentMethods.length,
    filters.ageMin ? 1 : 0,
    filters.ageMax ? 1 : 0,
    filters.dateFrom ? 1 : 0,
    filters.dateTo ? 1 : 0
  ].reduce((a, b) => a + (b > 0 ? 1 : 0), 0);

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <button 
          className="filter-toggle"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
          </svg>
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="filter-badge">{activeFilterCount}</span>
          )}
          <svg 
            className={`expand-icon ${isExpanded ? 'expanded' : ''}`} 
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

        {hasActiveFilters && (
          <button className="clear-filters-btn" onClick={onClear}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
            Clear All
          </button>
        )}
      </div>

      {isExpanded && (
        <div className="filter-body">
          <div className="filter-grid">
            {/* Multi-select filters */}
            <MultiSelect
              label="Region"
              options={filterOptions?.regions || []}
              selected={filters.regions}
              onChange={(values) => handleMultiSelectChange('regions', values)}
              placeholder="All Regions"
            />

            <MultiSelect
              label="Gender"
              options={filterOptions?.genders || []}
              selected={filters.genders}
              onChange={(values) => handleMultiSelectChange('genders', values)}
              placeholder="All Genders"
            />

            <MultiSelect
              label="Category"
              options={filterOptions?.categories || []}
              selected={filters.categories}
              onChange={(values) => handleMultiSelectChange('categories', values)}
              placeholder="All Categories"
            />

            <MultiSelect
              label="Tags"
              options={filterOptions?.tags || []}
              selected={filters.tags}
              onChange={(values) => handleMultiSelectChange('tags', values)}
              placeholder="All Tags"
            />

            <MultiSelect
              label="Payment Method"
              options={filterOptions?.paymentMethods || []}
              selected={filters.paymentMethods}
              onChange={(values) => handleMultiSelectChange('paymentMethods', values)}
              placeholder="All Methods"
            />

            {/* Age Range */}
            <div className="filter-group">
              <label className="filter-label">Age Range</label>
              <div className="range-inputs">
                <input
                  type="number"
                  className="range-input"
                  placeholder="Min"
                  value={filters.ageMin}
                  onChange={(e) => handleRangeChange('ageMin', e.target.value)}
                  min={filterOptions?.ageRange?.min || 0}
                  max={filterOptions?.ageRange?.max || 100}
                />
                <span className="range-separator">to</span>
                <input
                  type="number"
                  className="range-input"
                  placeholder="Max"
                  value={filters.ageMax}
                  onChange={(e) => handleRangeChange('ageMax', e.target.value)}
                  min={filterOptions?.ageRange?.min || 0}
                  max={filterOptions?.ageRange?.max || 100}
                />
              </div>
            </div>

            {/* Date Range */}
            <div className="filter-group filter-group-wide">
              <label className="filter-label">Date Range</label>
              <div className="range-inputs">
                <input
                  type="date"
                  className="date-input"
                  value={filters.dateFrom}
                  onChange={(e) => handleRangeChange('dateFrom', e.target.value)}
                  max={filters.dateTo || undefined}
                />
                <span className="range-separator">to</span>
                <input
                  type="date"
                  className="date-input"
                  value={filters.dateTo}
                  onChange={(e) => handleRangeChange('dateTo', e.target.value)}
                  min={filters.dateFrom || undefined}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FilterPanel;

