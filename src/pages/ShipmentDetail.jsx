import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getShipment, updateShipment } from '../services/api';

export default function ShipmentDetail() {
  const { id } = useParams();
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await getShipment(id);
        const data = res.data || res;
        setFormData({
          shipment_id: data.shipment_id || id,
          device_id: data.device_id || 'ESP32_001',
          latitude: data.latitude ?? 0,
          longitude: data.longitude ?? 0,
          temperature: data.temperature ?? 0,
          humidity: data.humidity ?? 0,
          status: data.status || 'EN_TRANSITO',
          observations: data.observations || '',
          timestamp: data.timestamp || new Date().toISOString(),
        });
      } catch (err) {
        setError(err.response?.data?.message || 'No se pudo cargar el envío.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      ...formData,
      shipment_id: id,
      latitude: Number(formData.latitude),
      longitude: Number(formData.longitude),
      temperature: Number(formData.temperature),
      humidity: Number(formData.humidity),
      timestamp: new Date().toISOString(),
    };

    try {
      await updateShipment(id, payload);
      setToast('Cambios guardados correctamente en AWS.');
      setTimeout(() => setToast(null), 4000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar el envío.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Cargando datos del envío {id}...</p>;
  if (error && !formData) return <p style={{ color: 'red' }}>Error: {error}</p>;

  const inputStyle = { width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box' };

  return (
    <div style={{ maxWidth: '550px' }}>
      <Link to="/shipments" style={{ display: 'inline-block', marginBottom: '12px' }}>
        ← Volver al Mapa
      </Link>

      <h1>Modificar Envío: {id}</h1>

      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: '#16a34a',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '8px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
            zIndex: 1000,
          }}
        >
          {toast}
        </div>
      )}

      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}

      {formData && (
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }}>
          <div>
            <label>Dispositivo IoT (solo lectura)</label>
            <input value={formData.device_id} disabled style={{ ...inputStyle, background: '#f1f5f9' }} />
          </div>

          <div>
            <label>Estado del Envío</label>
            <select name="status" value={formData.status} onChange={handleChange} style={inputStyle}>
              <option value="EN_TRANSITO">EN_TRANSITO</option>
              <option value="ENTREGADO">ENTREGADO</option>
              <option value="EN_REVISION">EN_REVISION</option>
              <option value="CANCELADO">CANCELADO</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label>Temperatura (°C)</label>
              <input type="number" step="any" name="temperature" value={formData.temperature} onChange={handleChange} style={inputStyle} />
            </div>
            <div>
              <label>Humedad (%)</label>
              <input type="number" step="any" name="humidity" value={formData.humidity} onChange={handleChange} style={inputStyle} />
            </div>
          </div>

          <div>
            <label>Observaciones de viaje</label>
            <textarea
              name="observations"
              rows="3"
              value={formData.observations}
              onChange={handleChange}
              placeholder="Ej. Sin contratiempos en carretera"
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            style={{
              padding: '10px 16px',
              background: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            {saving ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </form>
      )}
    </div>
  );
}