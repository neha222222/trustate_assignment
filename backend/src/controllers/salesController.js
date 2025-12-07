import { searchAndFilterSales, getFilterOptionsData } from '../services/salesService.js';

export function getSales(req, res) {
  try {
    const {
      search = '',
      regions = '',
      genders = '',
      categories = '',
      tags = '',
      paymentMethods = '',
      ageMin = '',
      ageMax = '',
      dateFrom = '',
      dateTo = '',
      sortBy = 'date',
      sortOrder = 'desc',
      page = '1',
      limit = '10'
    } = req.query;

    const filters = {
      search: search.trim(),
      regions: regions ? regions.split(',').filter(Boolean) : [],
      genders: genders ? genders.split(',').filter(Boolean) : [],
      categories: categories ? categories.split(',').filter(Boolean) : [],
      tags: tags ? tags.split(',').filter(Boolean) : [],
      paymentMethods: paymentMethods ? paymentMethods.split(',').filter(Boolean) : [],
      ageMin: ageMin ? parseInt(ageMin, 10) : null,
      ageMax: ageMax ? parseInt(ageMax, 10) : null,
      dateFrom: dateFrom || null,
      dateTo: dateTo || null
    };

    const sorting = {
      sortBy,
      sortOrder: sortOrder.toLowerCase() === 'asc' ? 'asc' : 'desc'
    };

    const pagination = {
      page: Math.max(1, parseInt(page, 10) || 1),
      limit: Math.min(100, Math.max(1, parseInt(limit, 10) || 10))
    };

    const result = searchAndFilterSales(filters, sorting, pagination);
    res.json(result);
  } catch (error) {
    console.error('Error in getSales:', error);
    res.status(500).json({ error: 'Failed to fetch sales data' });
  }
}

export function getFilterOptions(req, res) {
  try {
    const options = getFilterOptionsData();
    res.json(options);
  } catch (error) {
    console.error('Error in getFilterOptions:', error);
    res.status(500).json({ error: 'Failed to fetch filter options' });
  }
}
