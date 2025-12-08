// frontend/src/App.jsx

import SearchBar from "./components/SearchBar";
import SortingDropdown from "./components/SortingDropdown";
import SalesTable from "./components/SalesTable";
import Pagination from "./components/Pagination";
import FilterPanel from "./components/FilterPanel";
import { useState, useEffect } from "react";
import axios from "axios";

// ✅ Use Render backend in production, localhost in dev
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function App() {
  const [sales, setSales] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const [selectedRegions, setSelectedRegions] = useState([]);
  const [selectedGenders, setSelectedGenders] = useState([]);
  const [ageMin, setAgeMin] = useState("");
  const [ageMax, setAgeMax] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPayments, setSelectedPayments] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Fetch data from backend
  async function fetchSales() {
    try {
      const res = await axios.get(`${API_BASE_URL}/sales`, {
        params: {
          page,
          search,
          sort,
          regions: selectedRegions.join(","),
          genders: selectedGenders.join(","),
          categories: selectedCategories.join(","),
          payments: selectedPayments.join(","),
          ageMin: ageMin || undefined,
          ageMax: ageMax || undefined,
          startDate: startDate || undefined,
          endDate: endDate || undefined,
        },
      });

      setSales(res.data.data);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.log("Error loading data:", error);
    }
  }

  // Run fetchSales whenever filters/page change
  useEffect(() => {
    fetchSales();
  }, [
    page,
    search,
    sort,
    selectedRegions,
    selectedGenders,
    ageMin,
    ageMax,
    selectedCategories,
    selectedPayments,
    startDate,
    endDate,
  ]);

  function toggleSelection(value, listSetter, currentList) {
    if (currentList.includes(value)) {
      listSetter(currentList.filter((item) => item !== value));
    } else {
      listSetter([...currentList, value]);
    }
  }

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

      <SortingDropdown sort={sort} setSort={setSort} setPage={setPage} />

      <SalesTable data={sales} />

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}

export default App;
