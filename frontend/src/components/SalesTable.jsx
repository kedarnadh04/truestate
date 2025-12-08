// SalesTable.jsx
import React from "react";

export default function SalesTable({ data = [] }) {
  // compute simple metrics
  const totalUnits = data.reduce((s, r) => s + (r.qty || 1), 0);
  const totalAmount = data.reduce((s, r) => s + (Number(r.finalAmount) || 0), 0);
  const totalDiscount = data.reduce((s, r) => s + (Number(r.discount || 0) || 0), 0);

  return (
    <>
      <div className="metrics">
        <div className="metric">
          <div className="label">Total units sold</div>
          <div className="value">{totalUnits}</div>
        </div>
        <div className="metric">
          <div className="label">Total Amount</div>
          <div className="value">₹{totalAmount.toLocaleString()}</div>
        </div>
        <div className="metric">
          <div className="label">Total Discount</div>
          <div className="value">₹{totalDiscount.toLocaleString()}</div>
        </div>
      </div>

      <div className="table-card">
        <table className="table" cellSpacing="0">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Date</th>
              <th>Customer ID</th>
              <th>Customer name</th>
              <th>Phone Number</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Product Category</th>
              <th>Qty</th>
              <th>Final Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={10} className="empty">No records found</td>
              </tr>
            ) : (
              data.map((r, i) => (
                <tr key={r._id || i}>
                  <td>{r.transactionId || r.txn || "-"}</td>
                  <td>{r.date || r.txnDate || "-"}</td>
                  <td>{r.customerId || "-"}</td>
                  <td>{r.customer || r.customerName || "-"}</td>
                  <td>{r.phone || r.phoneNumber || "-"}</td>
                  <td>{r.gender || "-"}</td>
                  <td>{r.age ?? "-"}</td>
                  <td>{r.category || "-"}</td>
                  <td>{r.qty ?? "-"}</td>
                  <td>{r.finalAmount ?? "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
