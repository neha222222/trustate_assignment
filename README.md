# TruEstate - Retail Sales Management System

Full-stack app for managing 1M+ retail sales records with search, filters, sorting, and pagination.

## Tech Stack

**Backend:** Node.js, Express  
**Frontend:** React 18, Vite  
**Styling:** CSS Variables, DM Sans font

## Search Implementation

- Full-text search on Customer Name and Phone Number
- Case-insensitive, debounced (300ms)
- Works with all filters and sorting

## Filter Implementation

- Multi-select: Region, Gender, Category, Tags, Payment Method
- Range: Age (min/max), Date (from/to)
- All filters work together, state preserved during sort/search

## Sorting Implementation

- Date (Newest/Oldest), Quantity (High/Low), Customer Name (A-Z)
- Preserves search and filter state

## Pagination Implementation

- 10 items per page, Next/Previous navigation
- Maintains all state across page changes

## Setup Instructions

**1. Download Dataset**
- [Download from Google Drive](https://drive.google.com/file/d/1tzbyuxBmrBwMSXbL22r33FUMtO0V_lxb/view)
- Save as `truestate_assignment_dataset.csv` in project root

**2. Run Application**
```bash
# Backend (runs on :3001)
cd backend && npm install && npm run dev

# Frontend (runs on :5173)
cd frontend && npm install && npm run dev
```
