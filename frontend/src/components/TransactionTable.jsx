import { formatCurrency, formatDate, formatPhone, getStatusColor } from '../utils/formatters';
import './TransactionTable.css';

function TransactionTable({ data, loading, pagination }) {
  if (loading) {
    return (
      <div className="table-container">
        <div className="table-loading">
          <div className="loading-spinner"></div>
          <span>Loading transactions...</span>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="table-container">
        <div className="table-empty">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
            <path d="M8 11h6"/>
          </svg>
          <h3>No transactions found</h3>
          <p>Try adjusting your search or filters to find what you're looking for.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <div className="table-info">
        <span className="record-count">
          Showing <strong>{data.length}</strong> of <strong>{pagination?.totalRecords?.toLocaleString()}</strong> transactions
        </span>
      </div>
      
      <div className="table-wrapper">
        <table className="transaction-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Category</th>
              <th>Qty</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Payment</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={row.transactionId || index}>
                <td><span className="transaction-id">{row.transactionId}</span></td>
                <td><span className="date-cell">{formatDate(row.date)}</span></td>
                <td>
                  <div className="customer-cell">
                    <span className="customer-name">{row.customerName}</span>
                    <span className="customer-phone">{formatPhone(row.phoneNumber)}</span>
                  </div>
                </td>
                <td>
                  <div className="product-cell">
                    <span className="product-name">{row.productName}</span>
                    <span className="product-brand">{row.brand}</span>
                  </div>
                </td>
                <td><span className="category-badge">{row.productCategory}</span></td>
                <td><span className="quantity-cell">{row.quantity}</span></td>
                <td>
                  <div className="amount-cell">
                    <span className="final-amount">{formatCurrency(row.finalAmount)}</span>
                    {row.discountPercentage > 0 && (
                      <span className="discount-badge">-{row.discountPercentage}%</span>
                    )}
                  </div>
                </td>
                <td>
                  <span className={`status-badge ${getStatusColor(row.orderStatus)}`}>
                    {row.orderStatus}
                  </span>
                </td>
                <td><span className="payment-method">{row.paymentMethod}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionTable;
