// SortingDropdown.jsx
import React from "react";

export default function SortingDropdown({ sort, setSort, setPage }) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <label className="small">Sort by:</label>
      <select
        value={sort}
        onChange={(e) => { setSort(e.target.value); setPage(1); }}
        style={{ padding: "8px 10px", borderRadius: 6, border: "1px solid #e6e6e6" }}
      >
        <option value="">None</option>
        <option value="name_asc">Customer name (A - Z)</option>
        <option value="name_desc">Customer name (Z - A)</option>
        <option value="date_desc">Date (new - old)</option>
        <option value="date_asc">Date (old - new)</option>
        <option value="amount_desc">Amount (high - low)</option>
      </select>
    </div>
  );
}
