# Architecture

## Backend Architecture

```
backend/src/
├── index.js          # Server entry
├── routes/           # API endpoints
├── controllers/      # Request handlers
├── services/         # Business logic (search, filter, sort, paginate)
└── utils/            # CSV parser
```

**Data Flow:** Request → Route → Controller → Service → In-Memory Store → Response

**Key Points:**
- CSV loaded into memory at startup via streaming
- Pre-computed lowercase fields for fast search
- Single-pass filtering, native JS sort

## Frontend Architecture

```
frontend/src/
├── App.jsx           # State management
├── components/       # UI components
├── services/         # API calls
├── hooks/            # useDebounce
└── utils/            # Formatters
```

**Component Tree:**
```
App → Header, SearchBar, FilterPanel, SortingDropdown, TransactionTable, Pagination
```

**State:** search, filters, sortBy/Order, currentPage, sales[], pagination

## Data Flow

```
User Action → State Update → API Call → Update State → Re-render
```

## Module Responsibilities

| Module | Purpose |
|--------|---------|
| dataService | Load CSV, store data, build filter options |
| salesService | Search, filter, sort, paginate |
| api.js | Build queries, make HTTP calls |
| components/* | Render UI, handle interactions |
