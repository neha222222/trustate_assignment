import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <svg className="logo-icon" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="6" fill="currentColor"/>
            <path d="M8 10h16M8 16h12M8 22h8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span className="logo-text">TruEstate</span>
        </div>
        <h1 className="header-title">Retail Sales Management</h1>
        <div className="header-badge">Sales Dashboard</div>
      </div>
    </header>
  );
}

export default Header;

