import StatusTimeline from './StatusTimeline';

function ShipmentCard({ shipment }) {
  return (
    <div>
      <h3>Shipment Details</h3>

      <p>
        <strong>Tracking Number:</strong> {shipment.trackingNumber}
      </p>

      <p>
        <strong>Customer:</strong> {shipment.customerName}
      </p>

      <p>
        <strong>Destination:</strong> {shipment.destination}
      </p>

      <p>
        <strong>Status:</strong> {shipment.status}
      </p>

      <p>
        <strong>Estimated Delivery:</strong> {shipment.estimatedDelivery}
      </p>

      <StatusTimeline currentStatus={shipment.status} />
    </div>
  );
}

export default ShipmentCard;
