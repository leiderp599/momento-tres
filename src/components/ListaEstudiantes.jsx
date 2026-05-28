import { useState, useEffect } from 'react';
import { estudiantesService } from '../services/apiService';
import '../styles/ListaEstudiantes.css';

export default function ListaEstudiantes() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [filtro, setFiltro] = useState('');

  useEffect(() => {
    cargarEstudiantes();
  }, []);

  const cargarEstudiantes = async () => {
    try {
      setCargando(true);
      const datos = await estudiantesService.obtenerTodos();
      setEstudiantes(datos);
      setError('');
    } catch (error) {
      setError('No se pudo conectar con el servidor. ¿Está corriendo el backend?');
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  const estudiantesFiltrados = estudiantes.filter(estudiante =>
    estudiante.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    estudiante.documento.includes(filtro) ||
    estudiante.email.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="lista-container">
      <div className="lista-header">
        <h2>Lista de Estudiantes ({estudiantes.length})</h2>
        <button onClick={cargarEstudiantes} className="btn-refresh">
          Actualizar
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {cargando ? (
        <div className="cargando">Cargando estudiantes...</div>
      ) : estudiantes.length === 0 ? (
        <div className="sin-datos">No hay estudiantes registrados</div>
      ) : (
        <>
          <div className="filtro-container">
            <input
              type="text"
              placeholder="Buscar por nombre, documento o email..."
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              className="filtro-input"
            />
          </div>

          <div className="tabla-responsive">
            <table className="estudiantes-tabla">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Documento</th>
                  <th>Edad</th>
                  <th>Celular</th>
                  <th>Email</th>
                  <th>Sede</th>
                  <th>Clase</th>
                  <th>Nivel Académico</th>
                </tr>
              </thead>
              <tbody>
                {estudiantesFiltrados.map((estudiante, index) => (
                  <tr key={index} className="estudiante-row">
                    <td className="nombre">{estudiante.nombre}</td>
                    <td>{estudiante.documento}</td>
                    <td className="centered">{estudiante.edad}</td>
                    <td>{estudiante.celular}</td>
                    <td className="email">{estudiante.email}</td>
                    <td className="centered">{estudiante.sede}</td>
                    <td className="clase">{estudiante.clase}</td>
                    <td>{estudiante.nivelAcademico}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtro && estudiantesFiltrados.length === 0 && (
            <div className="sin-resultados">
              No se encontraron estudiantes que coincidan con la búsqueda
            </div>
          )}

          <div className="stats-footer">
            Mostrando {estudiantesFiltrados.length} de {estudiantes.length} estudiantes
          </div>
        </>
      )}
    </div>
  );
}
