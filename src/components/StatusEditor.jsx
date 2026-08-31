function StatusEditor({ shipment, onStatusChange }) {
  function handleChange(event) {
    onStatusChange(shipment.trackingNumber, event.target.value);
  }

  return (
    <select value={shipment.status} onChange={handleChange}>
      <option>Order Placed</option>
      <option>Package Packed</option>
      <option>Shipped</option>
      <option>Out for Delivery</option>
      <option>Delivered</option>
    </select>
  );
}

export default StatusEditor;
