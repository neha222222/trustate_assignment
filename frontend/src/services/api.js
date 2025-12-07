const API_BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * Fetch sales data with search, filters, sorting, and pagination
 */
export async function fetchSales(params) {
  const queryParams = new URLSearchParams();
  
  // Search
  if (params.search) {
    queryParams.set('search', params.search);
  }
  
  // Multi-select filters
  if (params.regions?.length) {
    queryParams.set('regions', params.regions.join(','));
  }
  if (params.genders?.length) {
    queryParams.set('genders', params.genders.join(','));
  }
  if (params.categories?.length) {
    queryParams.set('categories', params.categories.join(','));
  }
  if (params.tags?.length) {
    queryParams.set('tags', params.tags.join(','));
  }
  if (params.paymentMethods?.length) {
    queryParams.set('paymentMethods', params.paymentMethods.join(','));
  }
  
  // Range filters
  if (params.ageMin) queryParams.set('ageMin', params.ageMin);
  if (params.ageMax) queryParams.set('ageMax', params.ageMax);
  if (params.dateFrom) queryParams.set('dateFrom', params.dateFrom);
  if (params.dateTo) queryParams.set('dateTo', params.dateTo);
  
  // Sorting
  queryParams.set('sortBy', params.sortBy || 'date');
  queryParams.set('sortOrder', params.sortOrder || 'desc');
  
  // Pagination
  queryParams.set('page', params.page || 1);
  queryParams.set('limit', params.limit || 10);
  
  const response = await fetch(`${API_BASE}/sales?${queryParams}`);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return response.json();
}

/**
 * Fetch available filter options
 */
export async function fetchFilterOptions() {
  const response = await fetch(`${API_BASE}/sales/filters`);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return response.json();
}

