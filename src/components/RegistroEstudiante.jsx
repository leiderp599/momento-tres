import { useState } from 'react';
import { estudiantesService } from '../services/apiService';
import '../styles/RegistroEstudiante.css';

export default function RegistroEstudiante({ onEstudianteRegistrado }) {
  const [formData, setFormData] = useState({
    nombre: '',
    documento: '',
    edad: '',
    celular: '',
    email: '',
    direccion: '',
    sede: '',
    nivelAcademico: '',
    clase: 'Inglés',
  });

  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  const clases = [
    'Inglés',
    'Matemáticas',
    'Python',
    'Física',
    'Química',
    'Historia',
    'Literatura',
  ];

  const sedes = ['Sede Principal', 'Sede Norte', 'Sede Sur', 'Sede Centro', 'Sede Este', 'Sede Oeste'];

  const nivelesAcademicos = [
    'Primaria',
    'Secundaria',
    'Bachillerato',
    'Universitario',
    'Postgrado',
    'Técnico',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje('');

    try {
      if (!formData.nombre || !formData.documento || !formData.email) {
        setMensaje('Por favor completa los campos obligatorios');
        setCargando(false);
        return;
      }

      const estudianteData = {
        ...formData,
        edad: parseInt(formData.edad),
      };

      await estudiantesService.registrar(estudianteData);
      setMensaje('✅ Estudiante registrado exitosamente');
      
      setFormData({
        nombre: '',
        documento: '',
        edad: '',
        celular: '',
        email: '',
        direccion: '',
        sede: '',
        nivelAcademico: '',
        clase: 'Inglés',
      });

      if (onEstudianteRegistrado) {
        onEstudianteRegistrado();
      }

      setTimeout(() => setMensaje(''), 3000);
    } catch (error) {
      setMensaje('❌ Error al registrar estudiante: ' + error.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="registro-container">
      <h2>Registrar Nuevo Estudiante</h2>
      
      {mensaje && <div className="mensaje">{mensaje}</div>}

      <form onSubmit={handleSubmit} className="registro-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nombre">Nombre *</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej: Juan Pérez"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="documento">Documento *</label>
            <input
              type="text"
              id="documento"
              name="documento"
              value={formData.documento}
              onChange={handleChange}
              placeholder="Ej: 123456789"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="edad">Edad</label>
            <input
              type="number"
              id="edad"
              name="edad"
              value={formData.edad}
              onChange={handleChange}
              min="5"
              max="80"
              placeholder="Ej: 15"
            />
          </div>

          <div className="form-group">
            <label htmlFor="celular">Celular</label>
            <input
              type="tel"
              id="celular"
              name="celular"
              value={formData.celular}
              onChange={handleChange}
              placeholder="Ej: 3001234567"
            />
          </div>
        </div>

        <div className="form-group full-width">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Ej: estudiante@example.com"
            required
          />
        </div>

        <div className="form-group full-width">
          <label htmlFor="direccion">Dirección</label>
          <input
            type="text"
            id="direccion"
            name="direccion"
            value={formData.direccion}
            onChange={handleChange}
            placeholder="Ej: Calle 10 #20-30"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="sede">Sede</label>
            <select
              id="sede"
              name="sede"
              value={formData.sede}
              onChange={handleChange}
            >
              <option value="">Selecciona una sede</option>
              {sedes.map(sede => (
                <option key={sede} value={sede}>{sede}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="nivelAcademico">Nivel Académico</label>
            <select
              id="nivelAcademico"
              name="nivelAcademico"
              value={formData.nivelAcademico}
              onChange={handleChange}
            >
              <option value="">Selecciona un nivel</option>
              {nivelesAcademicos.map(nivel => (
                <option key={nivel} value={nivel}>{nivel}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group full-width">
          <label htmlFor="clase">Clase Inscrita</label>
          <select
            id="clase"
            name="clase"
            value={formData.clase}
            onChange={handleChange}
          >
            {clases.map(clase => (
              <option key={clase} value={clase}>{clase}</option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={cargando} className="btn-submit">
          {cargando ? 'Registrando...' : 'Registrar Estudiante'}
        </button>
      </form>
    </div>
  );
}
