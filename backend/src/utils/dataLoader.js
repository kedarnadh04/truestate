const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

function loadSalesData() {
  return new Promise((resolve, reject) => {
    const results = [];

    // point to your file: truestate_assignment_dataset.csv
    const filePath = path.join(__dirname, '..', 'data', 'truestate_assignment_dataset.csv');

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        results.push(row);
      })
      .on('end', () => {
        console.log('CSV file successfully processed. Rows:', results.length);
        resolve(results);
      })
      .on('error', (err) => {
        console.error('Error reading CSV:', err);
        reject(err);
      });
  });
}

module.exports = { loadSalesData };
