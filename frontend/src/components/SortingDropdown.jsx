function SortingDropdown({ sort, setSort, setPage }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label style={{ marginRight: "10px" }}>Sort by:</label>
      <select
        value={sort}
        onChange={(e) => {
          setSort(e.target.value);
          setPage(1);
        }}
      >
        <option value="">None</option>
        <option value="date">Date (Newest First)</option>
        <option value="quantity">Quantity</option>
        <option value="name">Customer Name (A–Z)</option>
      </select>
    </div>
  );
}

export default SortingDropdown;
