import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import Calculator from './components/Calculator';
import Dashboard from './components/Dashboard';
import AIAdvisor from './components/AIAdvisor';
import Challenges from './components/Challenges';
import { calculateEmissions } from './utils/calculatorHelper';

const DEFAULT_INPUTS = {
  carTravel: 25,                  // 25 km / day average
  carType: 'petrol',              // petrol, suv, hybrid, ev
  bikeTravel: 5,                  // 5 km / day
  busTravel: 10,                  // 10 km / day
  electricityConsumption: 300,    // 300 units / month
  energyTariff: 'grid',           // grid, mix, renewable
  flightsPerYear: 3,              // 3 flights / year
  dietType: 'balanced',           // meat, balanced, vegetarian, vegan
  recycleHabits: 'partial'        // none, partial, full
};


const DEFAULT_LOGS = [
  { id: 'log-1', name: 'Jan Baseline', total: 6800, date: '2026-01-10T12:00:00Z' },
  { id: 'log-2', name: 'Feb Progress', total: 6100, date: '2026-02-12T12:00:00Z' },
  { id: 'log-3', name: 'Mar Saving', total: 5300, date: '2026-03-14T12:00:00Z' },
  { id: 'log-4', name: 'Apr Carbon-Low', total: 4500, date: '2026-04-15T12:00:00Z' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  
  // 1. Footprint Inputs State
  const [inputs, setInputs] = useState(() => {
    const saved = localStorage.getItem('ecotrack_inputs');
    return saved ? JSON.parse(saved) : DEFAULT_INPUTS;
  });

  // 2. Logs History State
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem('ecotrack_logs');
    return saved ? JSON.parse(saved) : DEFAULT_LOGS;
  });

  // Persist Inputs
  useEffect(() => {
    localStorage.setItem('ecotrack_inputs', JSON.stringify(inputs));
  }, [inputs]);

  // Persist Logs
  useEffect(() => {
    localStorage.setItem('ecotrack_logs', JSON.stringify(logs));
  }, [logs]);

  // Calculate live emissions
  const emissions = calculateEmissions(inputs);

  // Add a history entry
  const handleAddLog = (name, total) => {
    const newLog = {
      id: `log-${Date.now()}`,
      name,
      total,
      date: new Date().toISOString()
    };
    setLogs(prev => [...prev, newLog]);
  };

  // Delete a history entry
  const handleDeleteLog = (id) => {
    setLogs(prev => prev.filter(log => log.id !== id));
  };

  // Auto-log current emissions if user completes calculator
  const handleSaveCalculatorLog = (currentEmissions) => {
    // Only save if there's no log created in the last 10 seconds with the same total
    const latestLog = logs[logs.length - 1];
    if (latestLog && latestLog.total === currentEmissions.total) {
      return; // Skip duplicate save
    }
    handleAddLog('Calculator Save', currentEmissions.total);
  };

  // Render view dynamically
  const renderView = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingPage setActiveTab={setActiveTab} />;
      case 'calculator':
        return (
          <Calculator 
            inputs={inputs} 
            setInputs={setInputs} 
            setActiveTab={setActiveTab}
            onSaveLog={handleSaveCalculatorLog}
          />
        );
      case 'dashboard':
        return (
          <Dashboard 
            emissions={emissions} 
            logs={logs}
            onAddLog={handleAddLog}
            onDeleteLog={handleDeleteLog}
            setActiveTab={setActiveTab}
          />
        );
      case 'advisor':
        return <AIAdvisor emissions={emissions} />;
      case 'challenges':
        return <Challenges />;
      default:
        return <LandingPage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen text-slate-900 relative bg-[#F3F4F8]">
      {/* Background glow decoration */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Floating Header */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Primary content area */}
      <main className="flex-1 w-full max-w-6xl mx-auto py-8">
        {renderView()}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
