const express = require('express');
const cors = require('cors');
const { loadSalesData } = require('./utils/dataLoader');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let salesData = [];

// Start server after loading CSV data
async function startServer() {
  try {
    salesData = await loadSalesData();

    // Just to confirm
    console.log('Loaded rows:', salesData.length);

    // Test route
    app.get('/', (req, res) => {
      res.send('Backend is working & data loaded!');
    });
app.get('/sales', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const pageSize = all;

  const search = (req.query.search || '').toLowerCase();
  const sort = req.query.sort || '';

  const regions = (req.query.regions || '').split(',').filter(Boolean);    // East,West,...
  const genders = (req.query.genders || '').split(',').filter(Boolean);    // Male,Female
  const categories = (req.query.categories || '').split(',').filter(Boolean); // Electronics,...
  const tags = (req.query.tags || '').split(',').filter(Boolean);          // wireless,organic
  const payments = (req.query.payments || '').split(',').filter(Boolean);  // UPI,Cash,...

  const ageMin = req.query.ageMin ? Number(req.query.ageMin) : null;
  const ageMax = req.query.ageMax ? Number(req.query.ageMax) : null;

  const startDate = req.query.startDate ? new Date(req.query.startDate) : null;
  const endDate = req.query.endDate ? new Date(req.query.endDate) : null;

  let filtered = salesData;

  // 1) SEARCH: Customer Name + Phone
  if (search) {
    filtered = filtered.filter((row) => {
      const name = (row['Customer Name'] || '').toLowerCase();
      const phone = (row['Phone Number'] || '').toLowerCase();
      return name.includes(search) || phone.includes(search);
    });
  }

  // 2) FILTERS

  // Region
  if (regions.length > 0) {
    filtered = filtered.filter((row) =>
      regions.includes(row['Customer Region'])
    );
  }

  // Gender
  if (genders.length > 0) {
    filtered = filtered.filter((row) =>
      genders.includes(row['Gender'])
    );
  }

  // Age range
  if (ageMin !== null) {
    filtered = filtered.filter((row) =>
      Number(row['Age']) >= ageMin
    );
  }
  if (ageMax !== null) {
    filtered = filtered.filter((row) =>
      Number(row['Age']) <= ageMax
    );
  }

  // Product Category
  if (categories.length > 0) {
    filtered = filtered.filter((row) =>
      categories.includes(row['Product Category'])
    );
  }

  // Tags (if any selected tag appears in row's tag string)
  if (tags.length > 0) {
    filtered = filtered.filter((row) => {
      const rowTags = (row['Tags'] || '').toLowerCase();
      return tags.some((t) => rowTags.includes(t.toLowerCase()));
    });
  }

  // Payment Method
  if (payments.length > 0) {
    filtered = filtered.filter((row) =>
      payments.includes(row['Payment Method'])
    );
  }

  // Date range
  if (startDate) {
    filtered = filtered.filter((row) => new Date(row['Date']) >= startDate);
  }
  if (endDate) {
    filtered = filtered.filter((row) => new Date(row['Date']) <= endDate);
  }

  // 3) SORTING
  if (sort === 'date') {
    filtered = filtered.sort(
      (a, b) => new Date(b['Date']) - new Date(a['Date'])
    );
  } else if (sort === 'quantity') {
    filtered = filtered.sort(
      (a, b) => Number(b['Quantity'] || 0) - Number(a['Quantity'] || 0)
    );
  } else if (sort === 'name') {
    filtered = filtered.sort((a, b) =>
      (a['Customer Name'] || '').localeCompare(b['Customer Name'] || '')
    );
  }

  // 4) PAGINATION
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const pagedData = filtered.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filtered.length / pageSize);

  res.json({
    data: pagedData,
    total: filtered.length,
    totalPages,
    currentPage: page,
  });
});



    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to load data or start server:', err);
  }
}

startServer();
