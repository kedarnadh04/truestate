// backend/src/index.js
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Example data (replace with your DB calls)
const SAMPLE_SALES = [
  { date: "2025-12-08", customer: "Rahul", phone: "9999", product: "X", qty: 1, finalAmount: 100 },
  // add more rows or replace with DB fetch
];

app.get("/sales", async (req, res, next) => {
  try {
    // If you intended to fetch from DB, ensure you assign the query result to a variable:
    // const all = await SalesModel.find(...);  // <-- 'all' must be declared before use
    // For now we return SAMPLE_SALES
    const page = parseInt(req.query.page || "1", 10);
    const pageSize = 10;
    const start = (page - 1) * pageSize;
    const paged = SAMPLE_SALES.slice(start, start + pageSize);
    const totalPages = Math.max(1, Math.ceil(SAMPLE_SALES.length / pageSize));

    // Return exactly the shape your frontend expects
    return res.json({ data: paged, totalPages });
  } catch (err) {
    // Pass to the error handler
    next(err);
  }
});

// Debug error handler (shows stack trace)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(err.status || 500).json({
    error: true,
    message: err.message || "Server error",
    stack: process.env.NODE_ENV === "production" ? "hidden" : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API listening on port ${PORT}`));
