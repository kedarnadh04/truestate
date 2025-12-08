// Pagination.jsx
import React from "react";

export default function Pagination({ page = 1, totalPages = 1, setPage }) {
  return (
    <div className="pagination" style={{ marginTop: 8 }}>
      <button className="btn" onClick={() => setPage(Math.max(1, page - 1))} disabled={page <= 1}>Previous</button>
      <div className="small">Page {page} of {totalPages}</div>
      <button className="btn" onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page >= totalPages}>Next</button>
    </div>
  );
}
