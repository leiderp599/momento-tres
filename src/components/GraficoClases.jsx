import { useState, useEffect } from 'react';
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { estudiantesService } from '../services/apiService';
import '../styles/GraficoClases.css';

const COLORES = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22'];

export default function GraficoClases() {
  const [datosClases, setDatosClases] = useState([]);
  const [datosSedes, setDatosSedes] = useState([]);
  const [datosNiveles, setDatosNiveles] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [totalEstudiantes, setTotalEstudiantes] = useState(0);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setCargando(true);
      const estudiantes = await estudiantesService.obtenerTodos();
      setTotalEstudiantes(estudiantes.length);

      const clases = {};
      estudiantes.forEach(e => {
        clases[e.clase] = (clases[e.clase] || 0) + 1;
      });
      setDatosClases(
        Object.entries(clases).map(([name, value]) => ({ name, value }))
      );

      const sedes = {};
      estudiantes.forEach(e => {
        sedes[e.sede || 'Sin especificar'] = (sedes[e.sede || 'Sin especificar'] || 0) + 1;
      });
      setDatosSedes(
        Object.entries(sedes).map(([name, value]) => ({ name, value }))
      );

      const niveles = {};
      estudiantes.forEach(e => {
        const nivel = e.nivelAcademico || 'Sin especificar';
        niveles[nivel] = (niveles[nivel] || 0) + 1;
      });
      setDatosNiveles(
        Object.entries(niveles).map(([name, value]) => ({ name, value }))
      );

      setError('');
    } catch (error) {
      setError('No se pudieron cargar los datos. ¿Está corriendo el backend?');
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  if (cargando) return <div className="cargando">Cargando estadísticas...</div>;

  return (
    <div className="graficos-container">
      <div className="graficos-header">
        <h2>Análisis Académico</h2>
        <div className="total-estudiantes">
          Total de Estudiantes: <strong>{totalEstudiantes}</strong>
        </div>
        <button onClick={cargarDatos} className="btn-refresh">
          Actualizar Gráficos
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {totalEstudiantes === 0 ? (
        <div className="sin-datos">No hay datos para mostrar</div>
      ) : (
        <div className="graficos-grid">
          <div className="grafico-card">
            <h3>Estudiantes por Clase</h3>
            {datosClases.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={datosClases}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {datosClases.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORES[index % COLORES.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="sin-datos">Sin datos</div>
            )}
          </div>

          <div className="grafico-card">
            <h3>Estudiantes por Sede</h3>
            {datosSedes.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={datosSedes}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3498db" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="sin-datos">Sin datos</div>
            )}
          </div>

          <div className="grafico-card full-width">
            <h3>Distribución por Nivel Académico</h3>
            {datosNiveles.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={datosNiveles} layout="vertical" margin={{ left: 150, right: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={140} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2ecc71" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="sin-datos">Sin datos</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
