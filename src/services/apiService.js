import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Endpoints para Estudiantes
export const estudiantesService = {
  // Obtener todos los estudiantes
  obtenerTodos: async () => {
    try {
      const response = await apiClient.get('/estudiantes');
      return response.data;
    } catch (error) {
      console.error('Error al obtener estudiantes:', error);
      throw error;
    }
  },

  // Registrar nuevo estudiante
  registrar: async (estudianteData) => {
    try {
      const response = await apiClient.post('/estudiantes', estudianteData);
      return response.data;
    } catch (error) {
      console.error('Error al registrar estudiante:', error);
      throw error;
    }
  },

  // Registrar múltiples estudiantes
  registrarMultiples: async (estudiantes) => {
    try {
      const promesas = estudiantes.map(estudiante => 
        apiClient.post('/estudiantes', estudiante)
      );
      const respuestas = await Promise.all(promesas);
      return respuestas.map(r => r.data);
    } catch (error) {
      console.error('Error al registrar múltiples estudiantes:', error);
      throw error;
    }
  },
};

export default apiClient;
