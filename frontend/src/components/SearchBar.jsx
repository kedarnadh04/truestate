function SearchBar({ search, setSearch, setPage }) {
  return (
    <input
      type="text"
      placeholder="Search Customer Name or Phone"
      value={search}
      onChange={(e) => {
        setSearch(e.target.value);
        setPage(1);
      }}
      style={{ padding: "8px", width: "300px", marginBottom: "20px" }}
    />
  );
}

export default SearchBar;
