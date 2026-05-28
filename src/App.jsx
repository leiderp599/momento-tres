import { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import RegistroEstudiante from './components/RegistroEstudiante';
import ListaEstudiantes from './components/ListaEstudiantes';
import GraficoClases from './components/GraficoClases';
import Estadisticas from './components/Estadisticas';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEstudianteRegistrado = () => {
    setRefreshKey(prev => prev + 1);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard key={refreshKey} />;
      case 'registrar':
        return <RegistroEstudiante onEstudianteRegistrado={handleEstudianteRegistrado} />;
      case 'estudiantes':
        return <ListaEstudiantes key={refreshKey} />;
      case 'graficos':
        return <GraficoClases key={refreshKey} />;
      case 'estadisticas':
        return <Estadisticas key={refreshKey} />;
      default:
        return <Dashboard key={refreshKey} />;
    }
  };

  return (
    <div className="app">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="app-main">
        {renderContent()}
      </main>
      <footer className="app-footer">
        <p>© academia digital proyecto integrador. todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
