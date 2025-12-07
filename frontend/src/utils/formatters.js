/**
 * Format currency in INR
 */
export function formatCurrency(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) return '₹0.00';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(amount);
}

/**
 * Format date to readable format
 */
export function formatDate(dateString) {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date);
}

/**
 * Format phone number
 */
export function formatPhone(phone) {
  if (!phone) return '-';
  // Format as XXX-XXX-XXXX if 10 digits
  if (phone.length === 10) {
    return `${phone.slice(0, 3)}-${phone.slice(3, 6)}-${phone.slice(6)}`;
  }
  return phone;
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text, maxLength = 30) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

/**
 * Get status color class
 */
export function getStatusColor(status) {
  const statusMap = {
    'Completed': 'status-completed',
    'Pending': 'status-pending',
    'Cancelled': 'status-cancelled',
    'Returned': 'status-returned'
  };
  return statusMap[status] || 'status-default';
}

