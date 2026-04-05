import { useState, useEffect } from 'react';
import axios from 'axios';
import { Line, Bar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, 
  LineElement, BarElement, Title, Tooltip, Legend, Filler 
} from 'chart.js';
import { AlertCircle, Activity, HeartPulse, Loader2, Cpu } from 'lucide-react';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, 
  BarElement, Title, Tooltip, Legend, Filler
);

const API_URL = 'http://localhost:8000';

const diseaseConfigs = [
  { id: 'diabetes', name: 'Diabetes Type II', icon: Activity, color: '#f43f5e' },
  { id: 'pcos', name: 'PCOS', icon: HeartPulse, color: '#8b5cf6' },
  { id: 'thyroid', name: 'Thyroid Imbalance', icon: AlertCircle, color: '#0ea5e9' }
];

const calculateRiskLevel = (score) => {
  if (score < 30) return { label: 'Low', className: 'text-emerald-400 bg-emerald-400/10' };
  if (score < 70) return { label: 'Moderate', className: 'text-amber-400 bg-amber-400/10' };
  return { label: 'High', className: 'text-rose-400 bg-rose-400/10' };
};

const Dashboard = ({ healthData }) => {
  const [simulation, setSimulation] = useState({
    bmi: Number(healthData?.bmi) || 24,
    sleepHours: Number(healthData?.sleepHours) || 7,
    exerciseMultiplier: healthData?.activityLevel === 'active' ? 1.5 : healthData?.activityLevel === 'moderate' ? 1.0 : 0.5,
  });

  const [risks, setRisks] = useState({ diabetes: 0, pcos: 0, thyroid: 0 });
  const [explainers, setExplainers] = useState([]);
  const [history, setHistory] = useState([]);
  const [diagMessage, setDiagMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRisk = async () => {
      setLoading(true);
      try {
        let pedigree = 0.5;
        if (healthData?.familyHistory === 'diabetes') pedigree = 0.8;
        if (healthData?.familyHistory === 'none') pedigree = 0.2;
        
        const payload = {
          user_id: 1, 
          Pregnancies: Number(healthData?.pregnancies) || 0,
          Glucose: Number(healthData?.bloodSugar) || 90,
          BloodPressure: Number(healthData?.bloodPressure) || 70,
          SkinThickness: Number(healthData?.skinThickness) || 20,
          Insulin: Number(healthData?.insulin) || 79,
          BMI: Number(simulation.bmi) || 24,
          DiabetesPedigree: pedigree,
          Age: Number(healthData?.age) || 30
        };

        const [resDiabetes, resPcos, resThyroid, resHistory] = await Promise.all([
          axios.post(`${API_URL}/api/predict/diabetes`, payload),
          axios.post(`${API_URL}/api/predict/pcos`, payload),
          axios.post(`${API_URL}/api/predict/thyroid`, payload),
          axios.get(`${API_URL}/users/1/history`).catch(() => ({ data: [] }))
        ]);

        setRisks({
          diabetes: resDiabetes.data.risk_score_percentage,
          pcos: resPcos.data.risk_score_percentage,
          thyroid: resThyroid.data.risk_score_percentage
        });

        if (resDiabetes.data.message) {
          setDiagMessage(resDiabetes.data.message);
        }

        if (resDiabetes.data.explainers) {
          setExplainers(resDiabetes.data.explainers);
        }

        if (resHistory.data && Array.isArray(resHistory.data)) {
          setHistory(resHistory.data);
        }

      } catch (error) {
        console.error("Error fetching predictions", error);
      }
      setLoading(false);
    };

    const timeoutId = setTimeout(() => fetchRisk(), 500);
    return () => clearTimeout(timeoutId);
  }, [simulation, healthData]);

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#cbd5e1' } }
    },
    scales: {
      y: { grid: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: '#94a3b8' } },
      x: { grid: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: '#94a3b8' } }
    }
  };

  const barChartOptions = {
    ...lineChartOptions,
    plugins: {
      legend: { display: false }
    }
  };

  // Plot actual historical data
  const lineChartData = {
    labels: history.length > 0 ? history.map((_, i) => `Sim ${i + 1}`) : ['Current Sim'],
    datasets: [
      {
        label: 'Historical Diabetes Risk Profile',
        data: history.length > 0 ? history.map(h => h.risk_score_percentage) : [risks.diabetes],
        borderColor: '#0ea5e9',
        backgroundColor: '#0ea5e9',
        tension: 0.4,
        fill: true,
        backgroundColor: 'rgba(14, 165, 233, 0.2)',
      }
    ]
  };

  const barChartData = {
    labels: explainers.length > 0 ? explainers.map(e => e.feature) : ['Analyzing...'],
    datasets: [
      {
        label: 'Impact Multiplier (%)',
        data: explainers.length > 0 ? explainers.map(e => e.impact) : [0],
        backgroundColor: 'rgba(168, 85, 247, 0.8)', // purple branding for AI explainers
        borderRadius: 4
      }
    ]
  };

  return (
    <div className="space-y-6 lg:space-y-8 animate-fade-in pb-12 relative">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          Health Intel
          {loading && <Loader2 className="w-6 h-6 animate-spin text-brand-400" />}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {diseaseConfigs.map((config) => {
          const score = risks[config.id];
          const level = calculateRiskLevel(score);
          const Icon = config.icon;
          
          if (config.id === 'pcos' && healthData?.gender === 'male') return null;

          return (
            <div key={config.id} className="glass-panel p-6 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 blur-xl transition-all duration-700" style={{ backgroundColor: config.color }}></div>
              <div className="flex justify-between items-start mb-6 z-10 relative">
                <div>
                  <h3 className="text-slate-300 font-medium mb-1">{config.name}</h3>
                  <div className={`text-xs px-2 py-1 rounded-full w-fit ${level.className} font-semibold border border-current transition-colors duration-500`}>
                    {level.label} Risk
                  </div>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${config.color}20`, color: config.color }}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-end gap-2 z-10 relative">
                <span className="text-4xl font-bold tracking-tight text-white">{score}</span>
                <span className="text-slate-400 font-medium text-sm mb-1">% probability</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Generative Diagnostics Box */}
      <div className="glass-panel p-6 border border-brand-500/50 shadow-[0_0_15px_rgba(30,58,138,0.3)] bg-gradient-to-r from-slate-900 to-slate-800">
        <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          <Cpu className="w-6 h-6 text-brand-400 animate-pulse" />
          Generative AI Diagnostics Context
        </h3>
        <p className="text-slate-300 leading-relaxed text-lg">
          {diagMessage || "Awaiting biomarks for neural computation..."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="glass-panel p-6 lg:col-span-1 border-brand-500/30">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white mb-2">Simulation Engine</h3>
            <p className="text-sm text-slate-400">Play with the sliders to see how lifestyle changes affect your risk dynamically.</p>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Target BMI</span>
                <span className="text-brand-400 font-bold">{simulation.bmi}</span>
              </div>
              <input 
                type="range" 
                min="18" max="40" step="0.5"
                value={simulation.bmi}
                onChange={(e) => setSimulation({ ...simulation, bmi: Number(e.target.value) })}
                className="w-full accent-brand-500 bg-slate-700/50 rounded-lg appearance-none h-2"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Sleep Hours/Night</span>
                <span className="text-brand-400 font-bold">{simulation.sleepHours}h</span>
              </div>
              <input 
                type="range" 
                min="4" max="12" step="0.5"
                value={simulation.sleepHours}
                onChange={(e) => setSimulation({ ...simulation, sleepHours: Number(e.target.value) })}
                className="w-full accent-brand-500 bg-slate-700/50 rounded-lg appearance-none h-2"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Activity Multiplier</span>
                <span className="text-brand-400 font-bold">{simulation.exerciseMultiplier}x</span>
              </div>
              <input 
                type="range" 
                min="0.5" max="2" step="0.1"
                value={simulation.exerciseMultiplier}
                onChange={(e) => setSimulation({ ...simulation, exerciseMultiplier: Number(e.target.value) })}
                className="w-full accent-brand-500 bg-slate-700/50 rounded-lg appearance-none h-2"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>Sedentary</span>
                <span>Active</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6">
            <h3 className="text-lg font-bold text-white mb-6">Historical AI Tracking Matrix</h3>
            <div className="h-64 w-full">
              <Line options={lineChartOptions} data={lineChartData} />
            </div>
          </div>

          <div className="glass-panel p-6">
            <h3 className="text-lg font-bold text-white mb-6">AI Feature Importance Profile</h3>
            <div className="h-56 w-full">
              <Bar options={barChartOptions} data={barChartData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
