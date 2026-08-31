import StatusEditor from './components/StatusEditor';
import { useShipments } from './context/ShipmentContext';

function Admin() {
  const { shipments, updateShipmentStatus } = useShipments();

  const total = shipments.length;

  const shipped = shipments.filter(
    (shipment) => shipment.status === 'Shipped'
  ).length;

  const outForDelivery = shipments.filter(
    (shipment) => shipment.status === 'Out for Delivery'
  ).length;

  const delivered = shipments.filter(
    (shipment) => shipment.status === 'Delivered'
  ).length;

  return (
    <>
      <main className="admin-page">
        <h2>Admin Dashboard</h2>

        <p>Manage your deliveries from here.</p>

        <div className="stats">
          <div className="stat-card">
            <h3>Total</h3>
            <strong>{total}</strong>
          </div>

          <div className="stat-card">
            <h3>Shipped</h3>
            <strong>{shipped}</strong>
          </div>

          <div className="stat-card">
            <h3>Out for Delivery</h3>
            <strong>{outForDelivery}</strong>
          </div>

          <div className="stat-card">
            <h3>Delivered</h3>
            <strong>{delivered}</strong>
          </div>
        </div>

        <section className="shipment-list">
          <h3>All Shipments</h3>

          {shipments.map((shipment) => (
            <div className="shipment-row" key={shipment.trackingNumber}>
              <div>
                <strong>{shipment.trackingNumber}</strong>

                <p>Customer: {shipment.customerName}</p>

                <p>Destination: {shipment.destination}</p>
              </div>

              <div>
                <p>
                  Status: <strong>{shipment.status}</strong>
                </p>

                <StatusEditor
                  shipment={shipment}
                  onStatusChange={updateShipmentStatus}
                />
              </div>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}

export default Admin;
