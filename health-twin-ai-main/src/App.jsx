import { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, LayoutDashboard, UserSquare2 } from 'lucide-react';
import InputForm from './components/InputForm';
import Dashboard from './components/Dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState('form');
  const [healthData, setHealthData] = useState(null);

  useEffect(() => {
    // Ensure default user exists for history tracking
    const ensureUser = async () => {
      try {
        await axios.post('http://localhost:8000/users/', {
          name: "Demo Patient",
          email: "demo@healthtwin.ai",
          age: 30
        });
      } catch (e) {
        console.log("User sync error or already exists");
      }
    };
    ensureUser();
  }, []);

  const handleFormSubmit = (data) => {
    setHealthData(data);
    setCurrentPage('dashboard');
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="mb-8 flex items-center justify-between glass-panel px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-brand-400 to-brand-600 rounded-lg shadow-lg">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-white">
            HealthTwin
          </h1>
        </div>
        <nav className="flex gap-4">
          <button 
            onClick={() => setCurrentPage('form')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              currentPage === 'form' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <UserSquare2 className="w-4 h-4" />
            <span className="hidden sm:inline">Profile</span>
          </button>
          <button 
            onClick={() => setCurrentPage('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              currentPage === 'dashboard' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </button>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto">
        {currentPage === 'form' ? (
          <InputForm onSubmit={handleFormSubmit} initialData={healthData} />
        ) : (
          <Dashboard healthData={healthData || {}} />
        )}
      </main>
    </div>
  );
}

export default App;
