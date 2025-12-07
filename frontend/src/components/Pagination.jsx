function Pagination({ page, totalPages, setPage }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <button
        disabled={page === 1}
        onClick={() => setPage((p) => p - 1)}
        style={{ marginRight: "10px" }}
      >
        Previous
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage((p) => p + 1)}
        style={{ marginLeft: "10px" }}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
