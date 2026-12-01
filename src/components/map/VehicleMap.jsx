import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function VehicleMap({ latestTelemetry, historicalCoordinates = [] }) {
  const lat = Number(latestTelemetry?.latitude);
  const lng = Number(latestTelemetry?.longitude);

  if (!latestTelemetry || Number.isNaN(lat) || Number.isNaN(lng)) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', border: '1px solid #ccc', borderRadius: '8px' }}>
        Esperando señal GPS válida del vehículo...
      </div>
    );
  }

  const currentPosition = [lat, lng];

  return (
    <MapContainer
      key={`${lat}-${lng}`}
      center={currentPosition}
      zoom={14}
      style={{ height: '450px', width: '100%', borderRadius: '8px' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={currentPosition}>
        <Popup>
          <div>
            <h4 style={{ margin: '0 0 6px 0' }}>Envío: {latestTelemetry.shipment_id}</h4>
            <p style={{ margin: '2px 0' }}><strong>Dispositivo:</strong> {latestTelemetry.device_id}</p>
            <p style={{ margin: '2px 0' }}><strong>Temperatura:</strong> {latestTelemetry.temperature} °C</p>
            <p style={{ margin: '2px 0' }}><strong>Humedad:</strong> {latestTelemetry.humidity} %</p>
            <p style={{ margin: '6px 0 0 0', fontSize: '12px', color: '#555' }}>
              Última lectura: {latestTelemetry.timestamp ? new Date(latestTelemetry.timestamp).toLocaleString() : 'Sin fecha'}
            </p>
          </div>
        </Popup>
      </Marker>

      {historicalCoordinates.length > 1 && (
        <Polyline positions={historicalCoordinates} color="blue" weight={4} opacity={0.7} />
      )}
    </MapContainer>
  );
}