import { Link } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import { getShipment } from '../services/api';
import VehicleMap from '../components/map/VehicleMap';

export default function Shipments() {
  const [shipmentId, setShipmentId] = useState('ENV-2026-8001N9');
  const [searchInput, setSearchInput] = useState('ENV-2026-8001N9');
  const [telemetry, setTelemetry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchShipment = useCallback(async (id) => {
    if (!id.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await getShipment(id.trim());
      setTelemetry(res.data || res);
    } catch (err) {
      setTelemetry(null);
      setError(err.response?.data?.message || 'No se pudo consultar el envío.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchShipment(shipmentId);

    // Polling cada 30 segundos
    const interval = setInterval(() => {
      fetchShipment(shipmentId);
    }, 30000);

    return () => clearInterval(interval);
  }, [shipmentId, fetchShipment]);

  const handleSearch = (e) => {
    e.preventDefault();
    setShipmentId(searchInput);
  };

  return (
    <div>
      <h1>Envíos y Rastreo Geográfico</h1>

      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Ej. ENV-2026-8001N9"
          style={{ padding: '8px', width: '250px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Buscar Envío
        </button>
      </form>

      {loading && <p>Cargando ubicación del envío...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        {telemetry && (
  <div style={{ marginBottom: '16px' }}>
    <Link
      to={`/shipments/${telemetry.shipment_id}`}
      style={{
        display: 'inline-block',
        padding: '8px 16px',
        background: '#2563eb',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '6px',
      }}
    >
      Modificar Envío ({telemetry.shipment_id})
    </Link>
  </div>
)}
      <VehicleMap latestTelemetry={telemetry} />
    </div>
  );
}