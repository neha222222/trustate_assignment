# TruEstate Backend

REST API for sales data with search, filter, sort, and pagination.

## Endpoints

**GET /api/sales** - Fetch sales with query params:
- `search` - Customer name/phone search
- `regions`, `genders`, `categories`, `tags`, `paymentMethods` - Comma-separated
- `ageMin`, `ageMax`, `dateFrom`, `dateTo` - Range filters
- `sortBy`, `sortOrder`, `page`, `limit`

**GET /api/sales/filters** - Get filter options

## Setup

```bash
npm install
npm run dev  # runs on :3001
```
