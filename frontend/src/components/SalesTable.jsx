function SalesTable({ data }) {
  return (
    <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Date</th>
          <th>Customer</th>
          <th>Phone</th>
          <th>Product</th>
          <th>Qty</th>
          <th>Final Amount</th>
        </tr>
      </thead>

      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            <td>{row["Date"]}</td>
            <td>{row["Customer Name"]}</td>
            <td>{row["Phone Number"]}</td>
            <td>{row["Product Name"]}</td>
            <td>{row["Quantity"]}</td>
            <td>{row["Final Amount"]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default SalesTable;
