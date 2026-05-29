import { useState, useEffect } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { estudiantesService } from '../services/apiService';
import '../styles/Estadisticas.css';

export default function Estadisticas() {
  const [datos, setDatos] = useState([]);
  const [resumen, setResumen] = useState({
    total: 0,
    edadMin: 0,
    edadMax: 0,
    edadPromedio: 0,
    clasesRegistradas: 0,
    clasePrincipal: 'N/A',
    inscritosClasePrincipal: 0,
    sedePrincipal: 'N/A',
    inscritosSedePrincipal: 0,
  });
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  const cargarEstadisticas = async () => {
    try {
      setCargando(true);
      const estudiantes = await estudiantesService.obtenerTodos();

      const datosEdadClase = estudiantes
        .filter((e) => e.edad)
        .map((e, idx) => ({
          id: idx,
          edad: Number(e.edad),
          clase: e.clase || 'Sin asignar',
          nombre: e.nombre || 'Sin nombre',
        }));

      const edades = estudiantes.map((u) => Number(u.edad)).filter(Boolean);
      const edadMin = edades.length > 0 ? Math.min(...edades) : 0;
      const edadMax = edades.length > 0 ? Math.max(...edades) : 0;
      const edadPromedio = edades.length > 0 ? Math.round(edades.reduce((a, b) => a + b, 0) / edades.length) : 0;

      const clases = {};
      const sedes = {};

      estudiantes.forEach((est) => {
        const clase = est.clase || 'Sin asignar';
        clases[clase] = (clases[clase] || 0) + 1;

        const sede = est.sede || 'Sin especificar';
        sedes[sede] = (sedes[sede] || 0) + 1;
      });

      const [clasePrincipal, inscritosClasePrincipal] = Object.entries(clases).sort((a, b) => b[1] - a[1])[0] || ['N/A', 0];
      const [sedePrincipal, inscritosSedePrincipal] = Object.entries(sedes).sort((a, b) => b[1] - a[1])[0] || ['N/A', 0];

      setDatos(datosEdadClase);
      setResumen({
        total: estudiantes.length,
        edadMin,
        edadMax,
        edadPromedio,
        clasesRegistradas: Object.keys(clases).length,
        clasePrincipal,
        inscritosClasePrincipal,
        sedePrincipal,
        inscritosSedePrincipal,
      });
      setError('');
    } catch (error) {
      setError('No se pudieron cargar las estadísticas');
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  if (cargando) return <div className="cargando">Cargando estadísticas...</div>;

  return (
    <div className="estadisticas-container">
      <div className="stats-header">
        <h2>Análisis Estadístico Académico</h2>
        <button onClick={cargarEstadisticas} className="btn-refresh">
          Actualizar
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="resumen-grid">
        <div className="resumen-card">
          <h4>Total de Estudiantes</h4>
          <p className="resumen-valor">{resumen.total}</p>
        </div>

        <div className="resumen-card">
          <h4>Edad Mínima</h4>
          <p className="resumen-valor">{resumen.edadMin}</p>
        </div>

        <div className="resumen-card">
          <h4>Edad Máxima</h4>
          <p className="resumen-valor">{resumen.edadMax}</p>
        </div>

        <div className="resumen-card">
          <h4>Edad Promedio</h4>
          <p className="resumen-valor">{resumen.edadPromedio}</p>
        </div>

        <div className="resumen-card">
          <h4>Clases Registradas</h4>
          <p className="resumen-valor">{resumen.clasesRegistradas}</p>
        </div>

        <div className="resumen-card">
          <h4>Clase Más Popular</h4>
          <p className="resumen-valor">{resumen.clasePrincipal}</p>
          <p className="resumen-subtitulo">{resumen.inscritosClasePrincipal} inscritos</p>
        </div>

        <div className="resumen-card">
          <h4>Sede con Más Inscritos</h4>
          <p className="resumen-valor">{resumen.sedePrincipal}</p>
          <p className="resumen-subtitulo">{resumen.inscritosSedePrincipal} inscritos</p>
        </div>
      </div>

      <div className="grafico-contenedor">
        <h3>Distribución de Edad por Clase</h3>
        {datos.length > 0 ? (
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" dataKey="edad" name="Edad" unit="años" />
              <YAxis type="category" dataKey="clase" name="Clase" width={160} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Legend />
              <Scatter name="Estudiantes" data={datos} fill="#667eea" />
            </ScatterChart>
          </ResponsiveContainer>
        ) : (
          <div className="sin-datos">Sin datos para mostrar</div>
        )}
      </div>

      <div className="info-adicional">
        <h3>Análisis rápido</h3>
        <div className="info-grid">
          <div className="info-box">
            <h4>Popularidad por Clase</h4>
            <p>
              La clase más solicitada es {resumen.clasePrincipal} con {resumen.inscritosClasePrincipal} estudiantes.
            </p>
          </div>

          <div className="info-box">
            <h4>Puntos de Atención</h4>
            <p>
              La sede con más inscritos es {resumen.sedePrincipal}, lo que ayuda a planificar recursos y horarios.
            </p>
          </div>

          <div className="info-box">
            <h4>Toma de decisiones</h4>
            <p>
              Usa estos datos para ajustar la oferta de clases, asignar profesores y balancear grupos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
