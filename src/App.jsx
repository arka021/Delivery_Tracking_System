import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './Home';
import Admin from './Admin';
import { ShipmentProvider } from './context/ShipmentContext';

function App() {
  return (
    <ShipmentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/admin" element={<Admin />} />
        </Routes>
      </BrowserRouter>
    </ShipmentProvider>
  );
}

export default App;
