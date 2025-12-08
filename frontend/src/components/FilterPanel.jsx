// FilterPanel.jsx
import React from "react";

/*
Props expected:
selectedRegions, setSelectedRegions,
selectedGenders, setSelectedGenders,
ageMin, setAgeMin, ageMax, setAgeMax,
selectedCategories, setSelectedCategories,
selectedPayments, setSelectedPayments,
startDate, setStartDate, endDate, setEndDate,
setPage
*/

const REGIONS = ["East", "West", "North", "South", "Central"];
const CATEGORIES = ["Electronics", "Clothing", "Beauty"];
const PAYMENTS = ["UPI", "Credit Card", "Debit Card", "Net Banking", "Wallet", "Cash"];
const GENDERS = ["Male", "Female"];

function CheckboxList({ items, selected, setSelected, setPage }) {
  const toggle = (v) => {
    const exists = selected.includes(v);
    const next = exists ? selected.filter((s) => s !== v) : [...selected, v];
    setSelected(next);
    setPage(1);
  };
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {items.map((it) => (
        <label key={it} className="chip" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="checkbox"
            checked={selected.includes(it)}
            onChange={() => toggle(it)}
          />
          <span style={{ marginLeft: 4 }}>{it}</span>
        </label>
      ))}
    </div>
  );
}

export default function FilterPanel(props) {
  const {
    selectedRegions, setSelectedRegions,
    selectedGenders, setSelectedGenders,
    ageMin, setAgeMin, ageMax, setAgeMax,
    selectedCategories, setSelectedCategories,
    selectedPayments, setSelectedPayments,
    startDate, setStartDate, endDate, setEndDate,
    setPage,
  } = props;

  return (
    <div style={{ marginBottom: 12 }}>
      <div className="filters">
        <div>
          <div className="label">Customer Region</div>
          <CheckboxList items={REGIONS} selected={selectedRegions} setSelected={setSelectedRegions} setPage={setPage} />
        </div>

        <div>
          <div className="label">Gender</div>
          <CheckboxList items={GENDERS} selected={selectedGenders} setSelected={setSelectedGenders} setPage={setPage} />
        </div>

        <div>
          <div className="label">Age</div>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              placeholder="Min"
              value={ageMin}
              onChange={(e) => { setAgeMin(e.target.value); setPage(1); }}
              style={{ width: 64, padding: "8px", borderRadius: 6, border: "1px solid #e6e6e6" }}
            />
            <input
              placeholder="Max"
              value={ageMax}
              onChange={(e) => { setAgeMax(e.target.value); setPage(1); }}
              style={{ width: 64, padding: "8px", borderRadius: 6, border: "1px solid #e6e6e6" }}
            />
          </div>
        </div>

        <div>
          <div className="label">Product Category</div>
          <CheckboxList items={CATEGORIES} selected={selectedCategories} setSelected={setSelectedCategories} setPage={setPage} />
        </div>

        <div>
          <div className="label">Payment</div>
          <CheckboxList items={PAYMENTS} selected={selectedPayments} setSelected={setSelectedPayments} setPage={setPage} />
        </div>

        <div>
          <div className="label">Date</div>
          <div style={{ display: "flex", gap: 8 }}>
            <input type="date" value={startDate} onChange={(e)=>{ setStartDate(e.target.value); setPage(1); }} />
            <input type="date" value={endDate} onChange={(e)=>{ setEndDate(e.target.value); setPage(1); }} />
          </div>
        </div>
      </div>
    </div>
  );
}
