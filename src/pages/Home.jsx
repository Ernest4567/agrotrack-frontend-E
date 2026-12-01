import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getShipment } from '../services/api';

export default function Home() {
  const [ultimoEnvio, setUltimoEnvio] = useState(null);

  useEffect(() => {
    // Consulta un envío de referencia para detectar alertas en vivo
    getShipment('ENV-2026-8001N9')
      .then((res) => setUltimoEnvio(res.data || res))
      .catch(() => setUltimoEnvio(null));
  }, []);

  // Evaluamos si hay alerta térmica o de humedad en el envío consultado
  const alertas = [];
  if (ultimoEnvio) {
    const temp = Number(ultimoEnvio.temperature);
    const hum = Number(ultimoEnvio.humidity);
    const tempMax = Number(ultimoEnvio.temp_max ?? 25);
    const tempMin = Number(ultimoEnvio.temp_min ?? 10);
    const humMax = Number(ultimoEnvio.humidity_max ?? 80);

    if (temp > tempMax || temp < tempMin) {
      alertas.push({
        id: 1,
        tipo: 'Alerta Térmica',
        envio: ultimoEnvio.shipment_id,
        detalle: `Temperatura fuera de rango: ${temp} °C (Permitido: ${tempMin} °C - ${tempMax} °C)`,
      });
    }
    if (hum > humMax) {
      alertas.push({
        id: 2,
        tipo: 'Alerta de Humedad',
        envio: ultimoEnvio.shipment_id,
        detalle: `Humedad elevada: ${hum}% (Máximo permitido: ${humMax}%)`,
      });
    }
  }

  const cardStyle = {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '16px',
    textAlign: 'center',
  };

  return (
    <div>
      <h1>Dashboard General - AgroTrack</h1>
      <p style={{ color: '#475569', marginBottom: '20px' }}>
        Resumen ejecutivo del monitoreo inteligente de productos agrícolas.
      </p>

      {/* Tarjetas de KPIs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '16px',
          marginBottom: '24px',
        }}
      >
        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 8px 0', color: '#475569', fontSize: '14px' }}>Envíos Activos</h3>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#0f172a' }}>3</p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 8px 0', color: '#475569', fontSize: '14px' }}>Dispositivos IoT</h3>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#2563eb' }}>2</p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 8px 0', color: '#475569', fontSize: '14px' }}>Alertas (24h)</h3>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: alertas.length > 0 ? '#dc2626' : '#16a34a' }}>
            {alertas.length}
          </p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 8px 0', color: '#475569', fontSize: '14px' }}>Conectividad</h3>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#16a34a' }}>98%</p>
        </div>
      </div>

      {/* Accesos Rápidos */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '28px', flexWrap: 'wrap' }}>
        <Link
          to="/shipments"
          style={{
            padding: '10px 18px',
            background: '#2563eb',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
          }}
        >
          Ver Mapa y Envíos
        </Link>
        <Link
          to="/register"
          style={{
            padding: '10px 18px',
            background: '#16a34a',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
          }}
        >
          + Registrar Nuevo Envío
        </Link>
      </div>

      {/* Sección de Alertas Recientes */}
      <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '16px' }}>
        <h2 style={{ marginTop: 0, fontSize: '18px' }}>Alertas Recientes</h2>
        {alertas.length === 0 ? (
          <p style={{ color: '#16a34a', margin: 0 }}>
            Sin incidencias abiertas. Todos los parámetros se encuentran dentro del rango permitido.
          </p>
        ) : (
          <ul style={{ paddingLeft: '20px', margin: 0 }}>
            {alertas.map((alerta) => (
              <li key={alerta.id} style={{ marginBottom: '8px', color: '#b91c1c' }}>
                <strong>{alerta.tipo} ({alerta.envio}):</strong> {alerta.detalle}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}