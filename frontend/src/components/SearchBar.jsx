// SearchBar.jsx
import React from "react";

export default function SearchBar({ search, setSearch, setPage }) {
  return (
    <div className="search-wrapper">
      <input
        aria-label="Search"
        placeholder="Name, Phone no."
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        style={{
          width: "100%",
          padding: "10px 12px",
          borderRadius: 8,
          border: "1px solid #e6e6e6",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}
