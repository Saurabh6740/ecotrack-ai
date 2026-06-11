import React, { useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Filler } from 'chart.js';
import { Pie, Bar, Line } from 'react-chartjs-2';
import { Calendar, Trash2, TrendingDown, Info, Award, Sun } from 'lucide-react';
import { calculateEcoScore } from '../utils/calculatorHelper';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Filler
);

export default function Dashboard({ emissions, logs, onAddLog, onDeleteLog, setActiveTab }) {
  const [logName, setLogName] = useState('');
  const ecoDetails = calculateEcoScore(emissions.total);

  // Offset Calculations
  const tonnes = emissions.total / 1000;
  const treesNeeded = Math.max(0, Math.ceil(emissions.total / 22)); // 1 tree absorbs ~22kg CO2/year
  const solarPanelsNeeded = Math.max(0, Math.ceil(emissions.total / 300)); // 1 panel offsets ~300kg CO2/year
  const offsetCostEst = Math.max(0, Math.round(tonnes * 12)); // ~$12 per Tonne of certified offset

  // 1. Pie Chart: Emission Sources
  const pieData = {
    labels: ['Car Commute', 'Bus Transit', 'Home Utilities', 'Aviation', 'Dietary Intake'],
    datasets: [
      {
        data: [
          emissions.car,
          emissions.bus,
          emissions.electricity,
          emissions.flights,
          emissions.diet
        ],
        backgroundColor: [
          'rgba(79, 110, 247, 0.8)',   // Car (accent blue)
          'rgba(6, 182, 212, 0.75)',   // Bus (cyan)
          'rgba(245, 158, 11, 0.75)',  // Electricity (amber)
          'rgba(99, 102, 241, 0.75)',  // Flights (indigo)
          'rgba(34, 197, 94, 0.75)',   // Diet (green)
        ],
        borderColor: [
          '#4F6EF7',
          '#06B6D4',
          '#F59E0B',
          '#6366F1',
          '#22C55E',
        ],
        borderWidth: 1.5,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#4B5563',
          font: { family: 'Inter', size: 11, weight: '500' },
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: '#1F2937',
        titleColor: '#FFFFFF',
        bodyColor: '#FFFFFF',
        callbacks: {
          label: (context) => ` ${context.label}: ${(context.raw / 1000).toFixed(2)} t CO₂`,
        },
      },
    },
  };

  // 2. Bar Chart: Comparative Comparison
  const barData = {
    labels: ['Your Footprint', 'Global Average', 'Paris Goal Target'],
    datasets: [
      {
        label: 'Annual Emissions (Tonnes CO2)',
        data: [tonnes, 4.7, 2.0],
        backgroundColor: [
          'rgba(79, 110, 247, 0.85)', // User (Blue)
          'rgba(239, 68, 68, 0.45)',  // Global Average (Red)
          'rgba(16, 185, 129, 0.65)', // Target (Green)
        ],
        borderColor: [
          '#4F6EF7',
          '#EF4444',
          '#10B981',
        ],
        borderWidth: 1.5,
        borderRadius: 8,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1F2937',
        titleColor: '#FFFFFF',
        bodyColor: '#FFFFFF',
        callbacks: {
          label: (context) => ` ${context.raw.toFixed(2)} Tonnes CO₂`,
        },
      },
    },
    scales: {
      y: {
        grid: { color: '#E5E7EB' },
        ticks: { color: '#6B7280', font: { family: 'Inter', size: 10 } },
        title: {
          display: true,
          text: 'Tonnes CO₂ / Year',
          color: '#6B7280',
          font: { family: 'Inter', size: 10, weight: '500' }
        }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#1F2937', font: { family: 'Inter', weight: '600', size: 11 } },
      },
    },
  };

  // 3. Line Chart: Monthly Trend (from history logs)
  const sortedLogs = [...logs].sort((a, b) => new Date(a.date) - new Date(b.date));
  const trendLabels = sortedLogs.map((log) => log.name);
  const trendDataPoints = sortedLogs.map((log) => log.total / 1000);

  const lineData = {
    labels: trendLabels.length > 0 ? trendLabels : ['Baseline'],
    datasets: [
      {
        label: 'Carbon Trend (t CO2)',
        data: trendDataPoints.length > 0 ? trendDataPoints : [tonnes],
        fill: true,
        backgroundColor: 'rgba(79, 110, 247, 0.05)',
        borderColor: '#4F6EF7',
        borderWidth: 2.5,
        pointBackgroundColor: '#3D5AF1',
        pointBorderColor: '#FFFFFF',
        pointHoverBackgroundColor: '#FFFFFF',
        pointHoverBorderColor: '#4F6EF7',
        pointRadius: 5,
        tension: 0.35,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1F2937',
        titleColor: '#FFFFFF',
        bodyColor: '#FFFFFF',
        callbacks: {
          label: (context) => ` ${parseFloat(context.raw).toFixed(2)} t CO₂`,
        },
      },
    },
    scales: {
      y: {
        grid: { color: '#E5E7EB' },
        ticks: { color: '#6B7280', font: { family: 'Inter', size: 10 } },
        title: {
          display: true,
          text: 'Tonnes CO₂',
          color: '#6B7280',
          font: { family: 'Inter', size: 10, weight: '500' }
        }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#4B5563', font: { family: 'Inter', size: 11 } },
      },
    },
  };

  const handleLogSave = (e) => {
    e.preventDefault();
    if (!logName.trim()) return;
    onAddLog(logName.trim(), emissions.total);
    setLogName('');
  };

  // SVG Circular Dash calculations
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (ecoDetails.score / 100) * circumference;

  // Render score badge with dynamic colors matching theme
  const getScoreBadgeStyles = (category) => {
    switch (category) {
      case 'Green Hero': return 'bg-emerald-50 border-emerald-200 text-emerald-700';
      case 'Eco Friendly': return 'bg-green-50 border-green-200 text-green-700';
      case 'Moderate': return 'bg-amber-50 border-amber-200 text-amber-700';
      default: return 'bg-rose-50 border-rose-200 text-rose-700';
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      
      {/* Upper Grid: Score & Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Eco Score Circular Gauge */}
        <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-between text-center space-y-4 bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between w-full border-b border-slate-100 pb-2">
            <h3 className="font-display font-bold text-lg text-slate-800">Your Eco Score</h3>
            <Award className="w-5 h-5 text-[#4F6EF7]" />
          </div>

          {/* SVG Gauge */}
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="circle-bg"
                strokeWidth="10"
              />
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="circle-progress"
                strokeWidth="10"
                stroke={`url(#scoreGradient)`}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4F6EF7" />
                  <stop offset="100%" stopColor="#3D5AF1" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-display font-black text-4xl text-slate-800">{ecoDetails.score}</span>
              <span className="text-2xs font-semibold text-slate-500 uppercase tracking-widest">Points</span>
            </div>
          </div>

          {/* Score Badge */}
          <div className="space-y-2 w-full">
            <span className={`inline-block px-4 py-1 rounded-full border text-xs font-bold tracking-wider uppercase ${getScoreBadgeStyles(ecoDetails.category)}`}>
              {ecoDetails.category}
            </span>
            <p className="text-slate-500 text-xs px-2 leading-relaxed">
              {ecoDetails.description}
            </p>
          </div>
        </div>

        {/* Footprint Summary Card */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-6 lg:col-span-2 bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="text-left">
              <h3 className="font-display font-bold text-xl text-slate-800">Annual Emissions Report</h3>
              <p className="text-slate-500 text-xs">Granular overview of CO₂ output across modules</p>
            </div>
            <button
              onClick={() => setActiveTab('calculator')}
              className="text-xs font-semibold text-[#4F6EF7] hover:text-[#3D5AF1] hover:underline flex items-center gap-1"
            >
              Adjust Inputs
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: 'Car Commute', val: emissions.car, color: 'text-rose-600' },
              { label: 'Public Transit', val: emissions.bus, color: 'text-amber-600' },
              { label: 'Home Utilities', val: emissions.electricity, color: 'text-yellow-600' },
              { label: 'Aviation', val: emissions.flights, color: 'text-indigo-600' },
              { label: 'Dietary Intake', val: emissions.diet, color: 'text-emerald-600' },
              { label: 'Recycle Saving', val: emissions.recycle, color: 'text-slate-500', isDiscount: true },
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-50/50 border border-slate-100 rounded-xl p-3 flex flex-col space-y-0.5 text-left">
                <span className="text-slate-500 text-3xs uppercase tracking-wider">{item.label}</span>
                <span className={`font-display font-bold text-base md:text-lg ${item.color}`}>
                  {item.isDiscount ? '-' : ''}{(Math.abs(item.val) / 1000).toFixed(2)}
                </span>
                <span className="text-slate-400 text-3xs font-semibold uppercase">Tonnes CO₂/yr</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#4F6EF7]/5 border border-[#4F6EF7]/10 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#4F6EF7]/10 rounded-lg text-[#4F6EF7]">
                <TrendingDown className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-slate-800">Net Annual Output</h4>
                <p className="text-slate-500 text-xs">Total greenhouse gas emissions with offsets</p>
              </div>
            </div>
            <span className="font-display font-black text-2xl md:text-3xl text-[#4F6EF7]">
              {tonnes.toFixed(2)} <span className="text-slate-500 text-sm font-normal">t CO₂/yr</span>
            </span>
          </div>
        </div>

      </div>

      {/* Middle Grid: Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Pie Chart Card */}
        <div className="glass-card rounded-2xl p-6 flex flex-col space-y-4 min-h-[350px] bg-white border border-[#E5E7EB] shadow-sm">
          <div className="text-left">
            <h3 className="font-display font-bold text-lg text-slate-800">Emission Sources</h3>
            <p className="text-slate-500 text-xs">Visual distribution of positive carbon sources</p>
          </div>
          <div className="relative flex-1 flex items-center justify-center h-64">
            {emissions.total === 0 ? (
              <p className="text-slate-400 text-sm">Please input values in the calculator to see distribution.</p>
            ) : (
              <Pie data={pieData} options={pieOptions} />
            )}
          </div>
        </div>

        {/* Bar Chart Card */}
        <div className="glass-card rounded-2xl p-6 flex flex-col space-y-4 min-h-[350px] bg-white border border-[#E5E7EB] shadow-sm">
          <div className="text-left">
            <h3 className="font-display font-bold text-lg text-slate-800">Relative Comparisons</h3>
            <p className="text-slate-500 text-xs">Comparing your footprint against global averages</p>
          </div>
          <div className="relative flex-1 h-64">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>

      </div>

      {/* Carbon Offset Simulator & History Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Offset Simulator Widget */}
        <div className="glass-card rounded-2xl p-6 lg:col-span-2 space-y-6 bg-white border border-[#E5E7EB] shadow-sm">
          <div className="text-left">
            <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
              <Sun className="w-5 h-5 text-amber-500" />
              Carbon Neutrality Simulator
            </h3>
            <p className="text-slate-500 text-xs">Simple actions needed to bring your carbon footprint to absolute net-zero</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#F3F4F8]/60 border border-[#E5E7EB] rounded-xl p-4 flex flex-col space-y-2 text-left">
              <span className="text-[#4F6EF7] font-bold text-2xs uppercase tracking-widest">Afforestation</span>
              <span className="font-display font-black text-2xl text-slate-800">{treesNeeded}</span>
              <span className="text-slate-500 text-xs font-medium">Mature trees to grow annually to absorb your footprint.</span>
            </div>
            
            <div className="bg-[#F3F4F8]/60 border border-[#E5E7EB] rounded-xl p-4 flex flex-col space-y-2 text-left">
              <span className="text-amber-600 font-bold text-2xs uppercase tracking-widest">Solar Panels</span>
              <span className="font-display font-black text-2xl text-slate-800">{solarPanelsNeeded}</span>
              <span className="text-slate-500 text-xs font-medium">Solar panels to install to offset emissions from grid usage.</span>
            </div>

            <div className="bg-[#F3F4F8]/60 border border-[#E5E7EB] rounded-xl p-4 flex flex-col space-y-2 text-left">
              <span className="text-cyan-600 font-bold text-2xs uppercase tracking-widest">Offset Value</span>
              <span className="font-display font-black text-2xl text-slate-800">${offsetCostEst}</span>
              <span className="text-slate-500 text-xs font-medium">Estimated monthly budget to purchase certified offsets.</span>
            </div>
          </div>

          <div className="bg-[#4F6EF7]/5 border border-[#4F6EF7]/10 rounded-xl p-4 text-xs text-slate-600 leading-relaxed text-left flex items-start gap-3">
            <div className="p-1 rounded bg-[#4F6EF7]/10 text-[#4F6EF7] shrink-0 mt-0.5">
              <Info className="w-4 h-4" />
            </div>
            <p>
              <strong>Did you know?</strong> An average human footprint requires about <strong>200 trees</strong> to be fully offset. Making simple choices like eating plant-based foods or switching to a green energy tariff reduces this offset burden instantly.
            </p>
          </div>
        </div>

        {/* History Log Manager */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-6 bg-white border border-[#E5E7EB] shadow-sm">
          <div className="space-y-4 text-left">
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800">History Log</h3>
              <p className="text-slate-500 text-xs">Save current metrics to track savings monthly</p>
            </div>

            <form onSubmit={handleLogSave} className="flex gap-2">
              <input
                type="text"
                placeholder="Entry name (e.g. June)"
                value={logName}
                onChange={(e) => setLogName(e.target.value)}
                maxLength={12}
                className="glass-input flex-1 px-3 py-2 rounded-xl text-sm font-medium focus:ring-1 focus:ring-[#4F6EF7]"
                required
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#4F6EF7] hover:bg-[#3D5AF1] text-white font-bold text-sm transition-all"
              >
                Log
              </button>
            </form>
          </div>

          {/* Logs List */}
          <div className="flex-1 overflow-y-auto max-h-40 pr-1 space-y-2 scrollbar-thin scrollbar-thumb-slate-200">
            {logs.length === 0 ? (
              <p className="text-slate-400 text-xs text-center py-6">No saved log entries yet.</p>
            ) : (
              [...logs].reverse().map((log) => (
                <div key={log.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/50 border border-[#E5E7EB] hover:border-slate-300 transition-colors">
                  <div className="text-left">
                    <p className="font-semibold text-xs text-slate-800">{log.name}</p>
                    <p className="text-3xs text-slate-400">{new Date(log.date).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display font-bold text-xs text-[#4F6EF7]">
                      {(log.total / 1000).toFixed(2)} t CO₂
                    </span>
                    <button
                      onClick={() => onDeleteLog(log.id)}
                      className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Delete entry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Bottom Historical Trend Chart */}
      <div className="glass-card rounded-2xl p-6 flex flex-col space-y-4 min-h-[300px] bg-white border border-[#E5E7EB] shadow-sm">
        <div className="flex items-center justify-between">
          <div className="text-left">
            <h3 className="font-display font-bold text-lg text-slate-800">Historical Footprint Trend</h3>
            <p className="text-slate-500 text-xs">Tracking carbon reductions across saved months</p>
          </div>
          <div className="flex items-center gap-1.5 text-3xs font-semibold uppercase tracking-wider text-[#4F6EF7] bg-[#4F6EF7]/10 px-2 py-1 rounded border border-[#4F6EF7]/20">
            <Calendar className="w-3.5 h-3.5" />
            <span>Trend Active</span>
          </div>
        </div>
        <div className="relative flex-1 h-56">
          <Line data={lineData} options={lineOptions} />
        </div>
      </div>

    </div>
  );
}
