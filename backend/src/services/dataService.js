import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseCSVLine } from '../utils/csvParser.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = process.env.DATA_FILE || path.resolve(__dirname, '../../../sample_dataset.csv');

let salesData = [];
let filterOptions = {
  regions: new Set(),
  genders: new Set(),
  categories: new Set(),
  tags: new Set(),
  paymentMethods: new Set(),
  ageRange: { min: Infinity, max: -Infinity },
  dateRange: { min: null, max: null }
};

export async function loadSalesData() {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    const records = [];
    
    const fileStream = fs.createReadStream(DATA_FILE, { encoding: 'utf8' });
    let buffer = '';
    let headers = null;
    let lineCount = 0;

    fileStream.on('data', (chunk) => {
      buffer += chunk;
      const lines = buffer.split('\n');
      buffer = lines.pop();

      for (const line of lines) {
        if (lineCount === 0) {
          headers = parseCSVLine(line);
          lineCount++;
          continue;
        }

        const values = parseCSVLine(line);
        if (values.length !== headers.length) continue;

        const record = createRecord(headers, values);
        if (record) {
          records.push(record);
          updateFilterOptions(record);
        }
        lineCount++;
      }
    });

    fileStream.on('end', () => {
      if (buffer.trim() && headers) {
        const values = parseCSVLine(buffer);
        if (values.length === headers.length) {
          const record = createRecord(headers, values);
          if (record) {
            records.push(record);
            updateFilterOptions(record);
          }
        }
      }

      salesData = records;
      
      filterOptions = {
        regions: [...filterOptions.regions].sort(),
        genders: [...filterOptions.genders].sort(),
        categories: [...filterOptions.categories].sort(),
        tags: [...filterOptions.tags].sort(),
        paymentMethods: [...filterOptions.paymentMethods].sort(),
        ageRange: filterOptions.ageRange,
        dateRange: filterOptions.dateRange
      };

      console.log(`Loaded ${records.length} records in ${Date.now() - startTime}ms`);
      resolve(records.length);
    });

    fileStream.on('error', reject);
  });
}

function createRecord(headers, values) {
  try {
    const record = {};
    headers.forEach((header, index) => {
      record[header.trim()] = values[index]?.trim() || '';
    });

    const age = parseInt(record['Age'], 10);
    const quantity = parseInt(record['Quantity'], 10);
    const pricePerUnit = parseFloat(record['Price per Unit']);
    const discountPercentage = parseFloat(record['Discount Percentage']);
    const totalAmount = parseFloat(record['Total Amount']);
    const finalAmount = parseFloat(record['Final Amount']);

    let tags = [];
    if (record['Tags']) {
      tags = record['Tags'].replace(/"/g, '').split(',').map(t => t.trim()).filter(Boolean);
    }

    return {
      transactionId: record['Transaction ID'],
      date: record['Date'],
      customerId: record['Customer ID'],
      customerName: record['Customer Name'],
      phoneNumber: record['Phone Number'],
      gender: record['Gender'],
      age: isNaN(age) ? null : age,
      customerRegion: record['Customer Region'],
      customerType: record['Customer Type'],
      productId: record['Product ID'],
      productName: record['Product Name'],
      brand: record['Brand'],
      productCategory: record['Product Category'],
      tags,
      quantity: isNaN(quantity) ? 0 : quantity,
      pricePerUnit: isNaN(pricePerUnit) ? 0 : pricePerUnit,
      discountPercentage: isNaN(discountPercentage) ? 0 : discountPercentage,
      totalAmount: isNaN(totalAmount) ? 0 : totalAmount,
      finalAmount: isNaN(finalAmount) ? 0 : finalAmount,
      paymentMethod: record['Payment Method'],
      orderStatus: record['Order Status'],
      deliveryType: record['Delivery Type'],
      storeId: record['Store ID'],
      storeLocation: record['Store Location'],
      salespersonId: record['Salesperson ID'],
      employeeName: record['Employee Name'],
      _searchCustomerName: record['Customer Name']?.toLowerCase() || '',
      _searchPhoneNumber: record['Phone Number'] || ''
    };
  } catch (e) {
    return null;
  }
}

function updateFilterOptions(record) {
  if (record.customerRegion) filterOptions.regions.add(record.customerRegion);
  if (record.gender) filterOptions.genders.add(record.gender);
  if (record.productCategory) filterOptions.categories.add(record.productCategory);
  if (record.paymentMethod) filterOptions.paymentMethods.add(record.paymentMethod);
  
  record.tags.forEach(tag => filterOptions.tags.add(tag));

  if (record.age !== null) {
    filterOptions.ageRange.min = Math.min(filterOptions.ageRange.min, record.age);
    filterOptions.ageRange.max = Math.max(filterOptions.ageRange.max, record.age);
  }

  if (record.date) {
    if (!filterOptions.dateRange.min || record.date < filterOptions.dateRange.min) {
      filterOptions.dateRange.min = record.date;
    }
    if (!filterOptions.dateRange.max || record.date > filterOptions.dateRange.max) {
      filterOptions.dateRange.max = record.date;
    }
  }
}

export function getSalesData() {
  return salesData;
}

export function getFilterOptions() {
  return filterOptions;
}
