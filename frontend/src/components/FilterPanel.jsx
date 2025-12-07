function FilterPanel({
  selectedRegions,
  setSelectedRegions,
  selectedGenders,
  setSelectedGenders,
  ageMin,
  setAgeMin,
  ageMax,
  setAgeMax,
  selectedCategories,
  setSelectedCategories,
  selectedPayments,
  setSelectedPayments,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  setPage,
}) {
  function toggle(value, list, setList) {
    if (list.includes(value)) {
      setList(list.filter((v) => v !== value));
    } else {
      setList([...list, value]);
    }
    setPage(1);
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginBottom: "20px",
        flexWrap: "wrap",
        border: "1px solid #ccc",
        padding: "10px",
      }}
    >
      {/* Regions */}
      <div>
        <strong>Region</strong>
        {["East", "West", "North", "South", "Central"].map((r) => (
          <div key={r}>
            <label>
              <input
                type="checkbox"
                checked={selectedRegions.includes(r)}
                onChange={() => toggle(r, selectedRegions, setSelectedRegions)}
              />
              {r}
            </label>
          </div>
        ))}
      </div>

      {/* Gender */}
      <div>
        <strong>Gender</strong>
        {["Male", "Female"].map((g) => (
          <div key={g}>
            <label>
              <input
                type="checkbox"
                checked={selectedGenders.includes(g)}
                onChange={() => toggle(g, selectedGenders, setSelectedGenders)}
              />
              {g}
            </label>
          </div>
        ))}
      </div>

      {/* Age Range */}
      <div>
        <strong>Age</strong>
        <div>
          <input
            type="number"
            placeholder="Min"
            value={ageMin}
            onChange={(e) => {
              setAgeMin(e.target.value);
              setPage(1);
            }}
            style={{ width: "70px", marginRight: "5px" }}
          />

          <input
            type="number"
            placeholder="Max"
            value={ageMax}
            onChange={(e) => {
              setAgeMax(e.target.value);
              setPage(1);
            }}
            style={{ width: "70px" }}
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <strong>Category</strong>
        {["Electronics", "Clothing", "Beauty"].map((c) => (
          <div key={c}>
            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes(c)}
                onChange={() =>
                  toggle(c, selectedCategories, setSelectedCategories)
                }
              />
              {c}
            </label>
          </div>
        ))}
      </div>

      {/* Payment */}
      <div>
        <strong>Payment</strong>
        {["UPI", "Credit Card", "Debit Card", "Net Banking", "Wallet", "Cash"].map(
          (p) => (
            <div key={p}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedPayments.includes(p)}
                  onChange={() =>
                    toggle(p, selectedPayments, setSelectedPayments)
                  }
                />
                {p}
              </label>
            </div>
          )
        )}
      </div>

      {/* Date Range */}
      <div>
        <strong>Date</strong>
        <div>
          <input
            type="date"
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <div>
          <input
            type="date"
            value={endDate}
            onChange={(e) => {
              setEndDate(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default FilterPanel;
