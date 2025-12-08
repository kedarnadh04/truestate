// frontend/src/App.jsx

import SearchBar from "./components/SearchBar";
import SortingDropdown from "./components/SortingDropdown";
import SalesTable from "./components/SalesTable";
import Pagination from "./components/Pagination";
import FilterPanel from "./components/FilterPanel";
import { useState, useEffect, useRef } from "react";
import axios from "axios";

// Backend URL (Render or localhost)
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.trim() || "https://truestate-iakq.onrender.com";

function App() {
  const [sales, setSales] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sort, setSort] = useState("");

  const [selectedRegions, setSelectedRegions] = useState([]);
  const [selectedGenders, setSelectedGenders] = useState([]);
  const [ageMin, setAgeMin] = useState("");
  const [ageMax, setAgeMax] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPayments, setSelectedPayments] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Refs for debounce and cancel token
  const searchDebounceRef = useRef(null);
  const cancelTokenRef = useRef(null);

  // Debounce search input (300ms)
  useEffect(() => {
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    searchDebounceRef.current = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => {
      if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    };
  }, [search]);

  // Reset page to 1 when filters/sort/search change
  // We use JSON.stringify on arrays to avoid unnecessary re-renders
  const filtersSignature = JSON.stringify({
    debouncedSearch,
    sort,
    regions: selectedRegions,
    genders: selectedGenders,
    ageMin,
    ageMax,
    categories: selectedCategories,
    payments: selectedPayments,
    startDate,
    endDate,
  });

  useEffect(() => {
    // whenever filtersSignature changes reset to page 1
    setPage(1);
  }, [filtersSignature]);

  async function fetchSales(currentPage) {
    // cancel previous request if any
    if (cancelTokenRef.current) {
      cancelTokenRef.current.cancel("Operation canceled due to new request.");
    }
    cancelTokenRef.current = axios.CancelToken.source();

    setLoading(true);
    setError(null);

    try {
      // Build params only when present
      const params = {
        page: currentPage,
      };

      if (debouncedSearch) params.search = debouncedSearch;
      if (sort) params.sort = sort;
      if (selectedRegions.length) params.regions = selectedRegions.join(",");
      if (selectedGenders.length) params.genders = selectedGenders.join(",");
      if (selectedCategories.length) params.categories = selectedCategories.join(",");
      if (selectedPayments.length) params.payments = selectedPayments.join(",");
      if (ageMin !== "") params.ageMin = ageMin;
      if (ageMax !== "") params.ageMax = ageMax;
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const res = await axios.get(`${API_BASE_URL.replace(/\/$/, "")}/sales`, {
        params,
        cancelToken: cancelTokenRef.current.token,
        timeout: 20000, // optional: 20s timeout
      });

      // expecting { data: [...], totalPages: N }
      setSales(res.data.data || []);
      setTotalPages(res.data.totalPages ?? 1);
    } catch (err) {
      if (!axios.isCancel(err)) {
        console.error("Error loading data:", err);
        setError(err.message || "Failed to load data");
      }
    } finally {
      setLoading(false);
    }
  }

  // Fetch when page changes OR when filtersSignature changes.
  // Using a combined effect so that we always fetch on page change too.
  useEffect(() => {
    fetchSales(page);

    // cleanup: cancel pending request if component unmounts or deps change
    return () => {
      if (cancelTokenRef.current) cancelTokenRef.current.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, filtersSignature]); // filtersSignature already includes debouncedSearch & sort & all filters

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Retail Sales Dashboard</h1>

      <SearchBar search={search} setSearch={setSearch} setPage={setPage} />

      <FilterPanel
        selectedRegions={selectedRegions}
        setSelectedRegions={setSelectedRegions}
        selectedGenders={selectedGenders}
        setSelectedGenders={setSelectedGenders}
        ageMin={ageMin}
        setAgeMin={setAgeMin}
        ageMax={ageMax}
        setAgeMax={setAgeMax}
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
        selectedPayments={selectedPayments}
        setSelectedPayments={setSelectedPayments}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        setPage={setPage}
      />

      <SortingDropdown
        sort={sort}
        setSort={(val) => {
          setSort(val);
        }}
        setPage={setPage}
      />

      {loading && <p>Loading...</p>}
      {error && (
        <p style={{ color: "red" }}>
          Error: {error}. (Check console for details)
        </p>
      )}

      <SalesTable data={sales} />

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}

export default App;
