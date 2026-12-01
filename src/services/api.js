import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// POST: Registrar nuevo envío
export const createShipment = async (shipmentData) => {
  const response = await api.post('/FUNCIONDato20-11', shipmentData);
  return response.data;
};

// GET: Consultar un envío por ID
export const getShipment = async (id) => {
  const response = await api.get(`/datosUsuario/${id}`);
  return response.data;
};

// PUT: Actualizar un envío existente
export const updateShipment = async (id, shipmentData) => {
  const response = await api.put(`/datosUsuario/${id}`, shipmentData);
  return response.data;
};

export default api;