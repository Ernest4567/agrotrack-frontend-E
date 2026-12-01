import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from '../pages/Home';
import Shipments from '../pages/Shipments';
import RegisterShipment from '../pages/RegisterShipment';
import ShipmentDetail from '../pages/ShipmentDetail';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '16px', padding: '16px', background: '#1e293b' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Inicio</Link>
        <Link to="/shipments" style={{ color: 'white', textDecoration: 'none' }}>Mapa y Envíos</Link>
        <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Registrar Envío</Link>
      </nav>

      <main style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shipments" element={<Shipments />} />
          <Route path="/register" element={<RegisterShipment />} />
          <Route path="/shipments/:id" element={<ShipmentDetail />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}