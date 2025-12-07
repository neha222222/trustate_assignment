import { getSalesData, getFilterOptions } from './dataService.js';

export function searchAndFilterSales(filters, sorting, pagination) {
  const data = getSalesData();
  
  let filtered = filterData(data, filters);
  filtered = sortData(filtered, sorting);
  
  const { page, limit } = pagination;
  const totalRecords = filtered.length;
  const totalPages = Math.ceil(totalRecords / limit);
  const startIndex = (page - 1) * limit;
  
  const paginatedData = filtered.slice(startIndex, startIndex + limit);
  
  const cleanedData = paginatedData.map(record => {
    const { _searchCustomerName, _searchPhoneNumber, ...clean } = record;
    return clean;
  });

  return {
    data: cleanedData,
    pagination: {
      currentPage: page,
      totalPages,
      totalRecords,
      limit,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  };
}

function filterData(data, filters) {
  const {
    search, regions, genders, categories, tags,
    paymentMethods, ageMin, ageMax, dateFrom, dateTo
  } = filters;

  const searchLower = search.toLowerCase();

  return data.filter(record => {
    if (searchLower) {
      const matchesName = record._searchCustomerName.includes(searchLower);
      const matchesPhone = record._searchPhoneNumber.includes(search);
      if (!matchesName && !matchesPhone) return false;
    }

    if (regions.length > 0 && !regions.includes(record.customerRegion)) return false;
    if (genders.length > 0 && !genders.includes(record.gender)) return false;
    if (categories.length > 0 && !categories.includes(record.productCategory)) return false;
    
    if (tags.length > 0) {
      const hasMatchingTag = record.tags.some(tag => tags.includes(tag));
      if (!hasMatchingTag) return false;
    }

    if (paymentMethods.length > 0 && !paymentMethods.includes(record.paymentMethod)) return false;
    if (ageMin !== null && record.age !== null && record.age < ageMin) return false;
    if (ageMax !== null && record.age !== null && record.age > ageMax) return false;
    if (dateFrom && record.date < dateFrom) return false;
    if (dateTo && record.date > dateTo) return false;

    return true;
  });
}

function sortData(data, { sortBy, sortOrder }) {
  const direction = sortOrder === 'asc' ? 1 : -1;

  return [...data].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'date':
        comparison = a.date.localeCompare(b.date);
        break;
      case 'quantity':
        comparison = a.quantity - b.quantity;
        break;
      case 'customerName':
        comparison = a.customerName.localeCompare(b.customerName);
        break;
      default:
        comparison = a.date.localeCompare(b.date);
    }

    return comparison * direction;
  });
}

export function getFilterOptionsData() {
  return getFilterOptions();
}
