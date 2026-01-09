import { StoreProvider } from './context/StoreContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Workouts from './pages/Workouts';
import Hydration from './pages/Hydration';
import Health from './pages/Health';

import Progress from './pages/Progress';
import Schedule from './pages/Schedule';
import Settings from './pages/Settings';
import { useState } from 'react';



function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Dashboard />;
      case 'workouts': return <Workouts />;
      case 'hydration': return <Hydration />;
      case 'health': return <Health />;

      case 'progress': return <Progress />;
      case 'schedule': return <Schedule />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;


    }
  };

  return (
    <StoreProvider>
      <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
        {renderPage()}
      </Layout>
    </StoreProvider>
  );
}

export default App;
