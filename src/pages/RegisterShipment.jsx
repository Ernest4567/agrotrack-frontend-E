import { useState } from 'react';
import { createShipment } from '../services/api';

export default function RegisterShipment() {
  const [formData, setFormData] = useState({
    shipment_id: '',
    device_id: 'ESP32_001',
    product: 'Aguacate Hass',
    origin: '',
    destination: '',
    latitude: '19.2433',
    longitude: '-103.7250',
    temperature: '22.5',
    humidity: '60',
    temp_min: '10',
    temp_max: '25',
    humidity_min: '40',
    humidity_max: '80',
  });

  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(null);
    setError(null);

    if (!formData.shipment_id.trim() || !formData.device_id.trim()) {
      setError('El ID de envío y el dispositivo IoT son obligatorios.');
      return;
    }

    const payload = {
      shipment_id: formData.shipment_id.trim(),
      device_id: formData.device_id.trim(),
      product: formData.product.trim(),
      origin: formData.origin.trim(),
      destination: formData.destination.trim(),
      latitude: Number(formData.latitude),
      longitude: Number(formData.longitude),
      temperature: Number(formData.temperature),
      humidity: Number(formData.humidity),
      temp_min: Number(formData.temp_min),
      temp_max: Number(formData.temp_max),
      humidity_min: Number(formData.humidity_min),
      humidity_max: Number(formData.humidity_max),
      status: 'EN_TRANSITO',
      timestamp: new Date().toISOString(),
    };

    setLoading(true);
    try {
      await createShipment(payload);
      setMensaje(`Envío ${payload.shipment_id} registrado correctamente en AWS.`);
      setFormData((prev) => ({ ...prev, shipment_id: '' }));
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrar el envío.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = { width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box' };

  return (
    <div style={{ maxWidth: '600px' }}>
      <h1>Registrar Nuevo Envío</h1>

      {mensaje && <p style={{ color: 'green', fontWeight: 'bold' }}>{mensaje}</p>}
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }}>
        <div>
          <label>ID de Envío (shipment_id) *</label>
          <input
            name="shipment_id"
            value={formData.shipment_id}
            onChange={handleChange}
            placeholder="Ej. ENV-2026-001"
            required
            style={inputStyle}
          />
        </div>

        <div>
          <label>Dispositivo IoT (device_id) *</label>
          <input
            name="device_id"
            value={formData.device_id}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div>
          <label>Producto Agrícola *</label>
          <input
            name="product"
            value={formData.product}
            onChange={handleChange}
            placeholder="Ej. Aguacate Hass, Jitomate, Mango"
            required
            style={inputStyle}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div>
            <label>Origen</label>
            <input name="origin" value={formData.origin} onChange={handleChange} placeholder="Ej. Colima" style={inputStyle} />
          </div>
          <div>
            <label>Destino</label>
            <input name="destination" value={formData.destination} onChange={handleChange} placeholder="Ej. Guadalajara" style={inputStyle} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div>
            <label>Latitud *</label>
            <input type="number" step="any" name="latitude" value={formData.latitude} onChange={handleChange} required style={inputStyle} />
          </div>
          <div>
            <label>Longitud *</label>
            <input type="number" step="any" name="longitude" value={formData.longitude} onChange={handleChange} required style={inputStyle} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div>
            <label>Temperatura Inicial (°C) *</label>
            <input type="number" step="any" name="temperature" value={formData.temperature} onChange={handleChange} required style={inputStyle} />
          </div>
          <div>
            <label>Humedad Inicial (%) *</label>
            <input type="number" step="any" name="humidity" value={formData.humidity} onChange={handleChange} required style={inputStyle} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div>
            <label>Temp. Mín / Máx (°C)</label>
            <div style={{ display: 'flex', gap: '6px' }}>
              <input type="number" name="temp_min" value={formData.temp_min} onChange={handleChange} style={inputStyle} />
              <input type="number" name="temp_max" value={formData.temp_max} onChange={handleChange} style={inputStyle} />
            </div>
          </div>
          <div>
            <label>Humedad Mín / Máx (%)</label>
            <div style={{ display: 'flex', gap: '6px' }}>
              <input type="number" name="humidity_min" value={formData.humidity_min} onChange={handleChange} style={inputStyle} />
              <input type="number" name="humidity_max" value={formData.humidity_max} onChange={handleChange} style={inputStyle} />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{ padding: '10px 16px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          {loading ? 'Registrando...' : 'Registrar Envío'}
        </button>
      </form>
    </div>
  );
}
