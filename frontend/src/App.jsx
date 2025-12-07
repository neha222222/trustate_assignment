import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import SortingDropdown from './components/SortingDropdown';
import TransactionTable from './components/TransactionTable';
import Pagination from './components/Pagination';
import { fetchSales, fetchFilterOptions } from './services/api';
import './styles/App.css';

function App() {
  // Filter state
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    regions: [],
    genders: [],
    categories: [],
    tags: [],
    paymentMethods: [],
    ageMin: '',
    ageMax: '',
    dateFrom: '',
    dateTo: ''
  });
  
  // Sorting state
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  
  // Data state
  const [sales, setSales] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [filterOptions, setFilterOptions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch filter options on mount
  useEffect(() => {
    async function loadFilterOptions() {
      try {
        const options = await fetchFilterOptions();
        setFilterOptions(options);
      } catch (err) {
        console.error('Failed to load filter options:', err);
      }
    }
    loadFilterOptions();
  }, []);

  // Fetch sales data when filters/sort/page change
  const loadSales = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetchSales({
        search,
        ...filters,
        sortBy,
        sortOrder,
        page: currentPage,
        limit: pageSize
      });
      
      setSales(response.data);
      setPagination(response.pagination);
    } catch (err) {
      setError('Failed to load sales data. Please try again.');
      console.error('Error loading sales:', err);
    } finally {
      setLoading(false);
    }
  }, [search, filters, sortBy, sortOrder, currentPage, pageSize]);

  useEffect(() => {
    loadSales();
  }, [loadSales]);

  // Reset to first page when filters change
  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
  };

  const handleSortChange = (field, order) => {
    setSortBy(field);
    setSortOrder(order);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearAllFilters = () => {
    setSearch('');
    setFilters({
      regions: [],
      genders: [],
      categories: [],
      tags: [],
      paymentMethods: [],
      ageMin: '',
      ageMax: '',
      dateFrom: '',
      dateTo: ''
    });
    setSortBy('date');
    setSortOrder('desc');
    setCurrentPage(1);
  };

  const hasActiveFilters = search || 
    Object.values(filters).some(v => 
      Array.isArray(v) ? v.length > 0 : v !== ''
    );

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="controls-section">
          <div className="search-sort-row">
            <SearchBar 
              value={search} 
              onChange={handleSearchChange} 
            />
            <SortingDropdown 
              sortBy={sortBy}
              sortOrder={sortOrder}
              onChange={handleSortChange}
            />
          </div>
          
          <FilterPanel 
            filters={filters}
            filterOptions={filterOptions}
            onChange={handleFilterChange}
            onClear={clearAllFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        <div className="results-section">
          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
              <button onClick={loadSales} className="retry-btn">Retry</button>
            </div>
          )}

          <TransactionTable 
            data={sales} 
            loading={loading}
            pagination={pagination}
          />
          
          {pagination && pagination.totalRecords > 0 && (
            <Pagination 
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

