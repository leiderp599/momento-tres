import '../styles/Header.css';

export default function Header({ activeTab, onTabChange }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>Academia Digital</h1>
          <p className="subtitle">Sistema de Registro Académico</p>
        </div>
        <nav className="navigation">
          <button
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => onTabChange('dashboard')}
          >
          Dashboard
          </button>
          <button
            className={`nav-btn ${activeTab === 'registrar' ? 'active' : ''}`}
            onClick={() => onTabChange('registrar')}
          >
          Registrar Estudiante
          </button>
          <button
            className={`nav-btn ${activeTab === 'estudiantes' ? 'active' : ''}`}
            onClick={() => onTabChange('estudiantes')}
          >
          Estudiantes
          </button>
          <button
            className={`nav-btn ${activeTab === 'graficos' ? 'active' : ''}`}
            onClick={() => onTabChange('graficos')}
          >
          Gráficos
          </button>
          <button
            className={`nav-btn ${activeTab === 'estadisticas' ? 'active' : ''}`}
            onClick={() => onTabChange('estadisticas')}
          >
          Estadísticas
          </button>
        </nav>
      </div>
    </header>
  );
}
