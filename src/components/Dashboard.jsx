import { useState, useEffect } from 'react';
import { estudiantesService } from '../services/apiService';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalEstudiantes: 0,
    estudiantesPorClase: {},
    estudiantesPorSede: {},
    nivelesAcademicos: {},
    edadPromedio: 0,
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

      if (estudiantes.length === 0) {
        setStats({
          totalEstudiantes: 0,
          estudiantesPorClase: {},
          estudiantesPorSede: {},
          nivelesAcademicos: {},
          edadPromedio: 0,
        });
        return;
      }

      const clases = {};
      const sedes = {};
      const niveles = {};
      let sumaEdades = 0;
      let conteoEdades = 0;

      estudiantes.forEach(e => {
        // Clases
        clases[e.clase] = (clases[e.clase] || 0) + 1;

        // Sedes
        sedes[e.sede || 'Sin especificar'] = (sedes[e.sede || 'Sin especificar'] || 0) + 1;

        // Niveles académicos
        const nivel = e.nivelAcademico || 'Sin especificar';
        niveles[nivel] = (niveles[nivel] || 0) + 1;

        // Edad promedio
        if (e.edad) {
          sumaEdades += e.edad;
          conteoEdades++;
        }
      });

      const edadPromedio = conteoEdades > 0 ? Math.round(sumaEdades / conteoEdades) : 0;

      setStats({
        totalEstudiantes: estudiantes.length,
        estudiantesPorClase: clases,
        estudiantesPorSede: sedes,
        nivelesAcademicos: niveles,
        edadPromedio,
      });

      setError('');
    } catch (error) {
      setError('No se pudieron cargar las estadísticas');
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  if (cargando) {
    return <div className="cargando">Cargando dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Dashboard Académico</h2>
        <button onClick={cargarEstadisticas} className="btn-refresh">
          Actualizar
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">👨‍🎓</div>
          <div className="stat-content">
            <h3>Total de Estudiantes</h3>
            <p className="stat-value">{stats.totalEstudiantes}</p>
          </div>
        </div>

        <div className="stat-card edad">
          <div className="stat-icon">🎂</div>
          <div className="stat-content">
            <h3>Edad Promedio</h3>
            <p className="stat-value">{stats.edadPromedio} años</p>
          </div>
        </div>

        <div className="stat-card clases">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <h3>Clases Activas</h3>
            <p className="stat-value">{Object.keys(stats.estudiantesPorClase).length}</p>
          </div>
        </div>

        <div className="stat-card sedes">
          <div className="stat-icon">🏫</div>
          <div className="stat-content">
            <h3>Sedes</h3>
            <p className="stat-value">{Object.keys(stats.estudiantesPorSede).length}</p>
          </div>
        </div>
      </div>

      <div className="details-grid">
        <div className="detail-card">
          <h3>Estudiantes por Clase</h3>
          {Object.keys(stats.estudiantesPorClase).length > 0 ? (
            <div className="detail-list">
              {Object.entries(stats.estudiantesPorClase).map(([clase, count]) => (
                <div key={clase} className="detail-item">
                  <span className="detail-label">{clase}</span>
                  <span className="detail-value">{count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="sin-datos">Sin datos</p>
          )}
        </div>

        <div className="detail-card">
          <h3>Estudiantes por Sede</h3>
          {Object.keys(stats.estudiantesPorSede).length > 0 ? (
            <div className="detail-list">
              {Object.entries(stats.estudiantesPorSede).map(([sede, count]) => (
                <div key={sede} className="detail-item">
                  <span className="detail-label">{sede}</span>
                  <span className="detail-value">{count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="sin-datos">Sin datos</p>
          )}
        </div>

        <div className="detail-card full-width">
          <h3>Niveles Académicos</h3>
          {Object.keys(stats.nivelesAcademicos).length > 0 ? (
            <div className="detail-list-horizontal">
              {Object.entries(stats.nivelesAcademicos).map(([nivel, count]) => (
                <div key={nivel} className="detail-item-small">
                  <span className="detail-label">{nivel}</span>
                  <span className="detail-value">{count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="sin-datos">Sin datos</p>
          )}
        </div>
      </div>
    </div>
  );
}
