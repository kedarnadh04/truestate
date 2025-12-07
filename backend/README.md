# Retail Sales Analysis – Full Stack Project

A complete full-stack application built using **Node.js + Express (Backend)** and **React + Vite (Frontend)**.  
The system provides **search, filtering, sorting, and pagination** over a retail sales dataset.

---

## PROJECT STRUCTURE

root/
backend/
package.json
README.md
src/
index.js
utils/
dataLoader.js
controllers/
services/
routes/
models/
data/
truestate_assignment_dataset.csv

frontend/
package.json
README.md
src/
App.jsx
components/
SearchBar.jsx
FilterPanel.jsx
SortingDropdown.jsx
SalesTable.jsx
Pagination.jsx

docs/
architecture.md

---

## HOW TO RUN THE PROJECT

1️ **Backend:**
cd backend  
npm install  
node src/index.js

Backend runs at: **http://localhost:5000**

2️ **Frontend:**
cd frontend  
npm install  
npm run dev

Frontend runs at: **http://localhost:5173**

---

## FEATURES IMPLEMENTED

**SEARCH**

- Search by Customer Name
- Search by Phone Number
- Case-insensitive search

**FILTERS**

- Region (East, West, North, South, Central)
- Gender
- Age Range
- Product Category
- Payment Method
- Date Range
- Tags (backend ready)

↕ **SORTING**

- Sort by Date (Newest first)
- Sort by Quantity
- Sort by Customer Name (A–Z)

  **PAGINATION**

- 10 results per page
- Works with search + filters + sorting

---

## API DOCUMENTATION

**GET /sales**

Query Parameters:

- `page` → page number
- `search` → customer name or phone
- `sort` → date | quantity | name
- `regions` → East,West
- `genders` → Male,Female
- `categories` → Electronics,Clothing,Beauty
- `payments` → UPI,Cash,Wallet,Credit Card
- `ageMin` / `ageMax` → age limits
- `startDate` / `endDate` → YYYY-MM-DD
- `tags` → multiple keyword matching

Examples:

- `/sales?page=1&search=ritika`
- `/sales?regions=West,North&genders=Female`
- `/sales?sort=quantity`
- `/sales?ageMin=20&ageMax=40`
- `/sales?startDate=2022-01-01&endDate=2023-12-31`

---

## BACKEND ARCHITECTURE

- CSV data loaded once using **csv-parser** into `salesData[]`
- Express API handles **search → filters → sorting → pagination**
- Very fast in-memory processing

**Tech Stack:**  
Node.js, Express.js, CSV-Parser, CORS

---

## FRONTEND ARCHITECTURE

**Components:**

- `SearchBar.jsx` → search input
- `FilterPanel.jsx` → all filters
- `SortingDropdown.jsx` → sorting control
- `SalesTable.jsx` → results table
- `Pagination.jsx` → next/previous buttons

**State Management:**

- React `useState` + `useEffect`
- Axios calls backend whenever state changes
- UI updates instantly

---

## ✔ COMPLETED CHECKLIST

- Full project structure → ✔
- Backend server + CSV loader → ✔
- Search → ✔
- Filters → ✔
- Sorting → ✔
- Pagination → ✔
- Component-based frontend → ✔
- API integration → ✔
- README + architecture docs → ✔

---
