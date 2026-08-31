import { useState } from 'react';
import { useShipments } from '../context/ShipmentContext';
import ShipmentCard from './ShipmentCard';

function TrackingSearch() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [shipment, setShipment] = useState(null);

  const { shipments } = useShipments();

  function handleSubmit(event) {
    event.preventDefault();

    const foundShipment = shipments.find(
      (item) => item.trackingNumber === trackingNumber
    );

    setShipment(foundShipment || null);
  }

  return (
    <section>
      <h2>Track Your Package</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter tracking number"
          value={trackingNumber}
          onChange={(event) => setTrackingNumber(event.target.value)}
        />

        <button type="submit">Track Package</button>
      </form>

      {shipment && <ShipmentCard shipment={shipment} />}
    </section>
  );
}

export default TrackingSearch;
