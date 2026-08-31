import { createContext, useContext, useState } from 'react';
import initialShipments from '../data/shipments';

const ShipmentContext = createContext();

export function ShipmentProvider({ children }) {
  const [shipments, setShipments] = useState(initialShipments);

  function updateShipmentStatus(trackingNumber, newStatus) {
    setShipments((currentShipments) =>
      currentShipments.map((shipment) =>
        shipment.trackingNumber === trackingNumber
          ? { ...shipment, status: newStatus }
          : shipment
      )
    );
  }

  return (
    <ShipmentContext.Provider
      value={{
        shipments,
        updateShipmentStatus,
      }}
    >
      {children}
    </ShipmentContext.Provider>
  );
}

export function useShipments() {
  return useContext(ShipmentContext);
}
