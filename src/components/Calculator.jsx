import React from 'react';
import { Car, Bike, Bus, Zap, Plane, Info, ArrowRight, Utensils, Trash2 } from 'lucide-react';
import { calculateEmissions } from '../utils/calculatorHelper';

export default function Calculator({ inputs, setInputs, setActiveTab, onSaveLog }) {
  
  const handleChange = (name, value) => {
    if (['carType', 'energyTariff', 'dietType', 'recycleHabits'].includes(name)) {
      setInputs(prev => ({
        ...prev,
        [name]: value
      }));
    } else {
      const numericValue = value === '' ? 0 : Math.max(0, parseFloat(value));
      setInputs(prev => ({
        ...prev,
        [name]: numericValue
      }));
    }
  };

  const currentEmissions = calculateEmissions(inputs);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSaveLog) {
      onSaveLog(currentEmissions);
    }
    setActiveTab('dashboard');
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Calculator Form */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card rounded-2xl p-6 md:p-8 space-y-6">
            <div className="space-y-2 text-left">
              <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-800">
                Configure Consumption Metrics
              </h2>
              <p className="text-slate-500 text-sm md:text-base">
                Input your daily travel, energy usage, and dietary habits to generate your realistic carbon footprint.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* SECTION 1: TRANSPORTATION */}
              <div className="space-y-4 text-left">
                <h3 className="text-sm font-semibold text-[#4F6EF7] uppercase tracking-widest border-b border-slate-200 pb-2">
                  1. Transportation
                </h3>
                
                {/* Car Travel input + Car Type selector */}
                <div className="space-y-4 bg-slate-50/50 border border-[#E5E7EB] rounded-xl p-4 md:p-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg border text-rose-500 bg-rose-50 border-rose-100">
                        <Car className="w-5 h-5" />
                      </div>
                      <div>
                        <label className="font-display font-semibold text-slate-700 text-sm md:text-base">
                          Car Commute
                        </label>
                        <p className="text-3xs text-slate-400">Daily average distance driven</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end md:self-auto">
                      <div className="group relative">
                        <Info className="w-4.5 h-4.5 text-slate-400 hover:text-[#4F6EF7] cursor-pointer transition-colors" />
                        <div className="absolute bottom-full right-0 mb-2 w-64 p-3 rounded-lg bg-white border border-slate-200 text-xs text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg z-20">
                          Configure commute distance and type of fuel/engine. SUV releases high CO2, while EV has minimal indirect grid footprint.
                        </div>
                      </div>
                      <input
                        type="number"
                        min="0"
                        max="300"
                        value={inputs.carTravel === 0 ? '' : inputs.carTravel}
                        onChange={(e) => handleChange('carTravel', e.target.value)}
                        placeholder="0"
                        className="glass-input w-20 px-3 py-1.5 rounded-lg text-center font-bold text-sm"
                      />
                      <span className="text-xs text-slate-500 font-semibold">km/day</span>
                    </div>
                  </div>

                  {/* Range slider */}
                  <input
                    type="range"
                    min="0"
                    max="200"
                    step="1"
                    value={inputs.carTravel}
                    onChange={(e) => handleChange('carTravel', e.target.value)}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#4F6EF7] focus:outline-none"
                  />

                  {/* Car Type select */}
                  <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4 pt-2 border-t border-slate-100">
                    <span className="text-xs text-slate-500 font-medium">Select Vehicle Type:</span>
                    <select
                      value={inputs.carType}
                      onChange={(e) => handleChange('carType', e.target.value)}
                      className="glass-input px-3 py-1.5 rounded-lg text-xs font-semibold"
                    >
                      <option value="petrol">Standard Petrol/Diesel Car (170g/km)</option>
                      <option value="suv">SUV or Large Diesel (250g/km)</option>
                      <option value="hybrid">Efficient Hybrid (90g/km)</option>
                      <option value="ev">Electric Vehicle (EV) (40g/km indirect)</option>
                    </select>
                  </div>
                </div>

                {/* Bike Travel */}
                <div className="space-y-3 bg-slate-50/50 border border-[#E5E7EB] rounded-xl p-4 md:p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg border text-emerald-600 bg-emerald-50 border-emerald-100">
                        <Bike className="w-5 h-5" />
                      </div>
                      <div>
                        <label className="font-display font-semibold text-slate-700 text-sm md:text-base">
                          Bicycle/Walking
                        </label>
                        <p className="text-3xs text-slate-400">Zero direct emissions active transport</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={inputs.bikeTravel === 0 ? '' : inputs.bikeTravel}
                        onChange={(e) => handleChange('bikeTravel', e.target.value)}
                        placeholder="0"
                        className="glass-input w-20 px-3 py-1.5 rounded-lg text-center font-bold text-sm"
                      />
                      <span className="text-xs text-slate-500 font-semibold">km/day</span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="50"
                    step="1"
                    value={inputs.bikeTravel}
                    onChange={(e) => handleChange('bikeTravel', e.target.value)}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#4F6EF7] focus:outline-none"
                  />
                </div>

                {/* Bus Travel */}
                <div className="space-y-3 bg-slate-50/50 border border-[#E5E7EB] rounded-xl p-4 md:p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg border text-amber-600 bg-amber-50 border-amber-100">
                        <Bus className="w-5 h-5" />
                      </div>
                      <div>
                        <label className="font-display font-semibold text-slate-700 text-sm md:text-base">
                          Public Transit
                        </label>
                        <p className="text-3xs text-slate-400">Shared bus or rail commutes</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min="0"
                        max="200"
                        value={inputs.busTravel === 0 ? '' : inputs.busTravel}
                        onChange={(e) => handleChange('busTravel', e.target.value)}
                        placeholder="0"
                        className="glass-input w-20 px-3 py-1.5 rounded-lg text-center font-bold text-sm"
                      />
                      <span className="text-xs text-slate-500 font-semibold">km/day</span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={inputs.busTravel}
                    onChange={(e) => handleChange('busTravel', e.target.value)}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#4F6EF7] focus:outline-none"
                  />
                </div>
              </div>

              {/* SECTION 2: ENERGY & ELECTRICITY */}
              <div className="space-y-4 text-left">
                <h3 className="text-sm font-semibold text-[#4F6EF7] uppercase tracking-widest border-b border-slate-200 pb-2">
                  2. Home Utilities
                </h3>

                <div className="space-y-4 bg-slate-50/50 border border-[#E5E7EB] rounded-xl p-4 md:p-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg border text-yellow-600 bg-yellow-50 border-yellow-100">
                        <Zap className="w-5 h-5" />
                      </div>
                      <div>
                        <label className="font-display font-semibold text-slate-700 text-sm md:text-base">
                          Electricity Usage
                        </label>
                        <p className="text-3xs text-slate-400">Monthly utility grid units consumed</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end md:self-auto">
                      <div className="group relative">
                        <Info className="w-4.5 h-4.5 text-slate-400 hover:text-[#4F6EF7] cursor-pointer transition-colors" />
                        <div className="absolute bottom-full right-0 mb-2 w-64 p-3 rounded-lg bg-white border border-slate-200 text-xs text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg z-20">
                          Electricity is calculated by multiplying units consumed by grid emission factors. Standard coal grid mix is dirty, while renewable tariffs bring grid footprint to zero.
                        </div>
                      </div>
                      <input
                        type="number"
                        min="0"
                        max="2000"
                        value={inputs.electricityConsumption === 0 ? '' : inputs.electricityConsumption}
                        onChange={(e) => handleChange('electricityConsumption', e.target.value)}
                        placeholder="0"
                        className="glass-input w-20 px-3 py-1.5 rounded-lg text-center font-bold text-sm"
                      />
                      <span className="text-xs text-slate-500 font-semibold">kWh/mo</span>
                    </div>
                  </div>

                  {/* Range slider */}
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="5"
                    value={inputs.electricityConsumption}
                    onChange={(e) => handleChange('electricityConsumption', e.target.value)}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#4F6EF7] focus:outline-none"
                  />

                  {/* Energy Tariff select */}
                  <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4 pt-2 border-t border-slate-100">
                    <span className="text-xs text-slate-500 font-medium">Select Power Supplier Tariff:</span>
                    <select
                      value={inputs.energyTariff}
                      onChange={(e) => handleChange('energyTariff', e.target.value)}
                      className="glass-input px-3 py-1.5 rounded-lg text-xs font-semibold"
                    >
                      <option value="grid">Default Grid Utility Tariff (500g/kWh)</option>
                      <option value="mix">Partial Low-Carbon/Renewable Mix (220g/kWh)</option>
                      <option value="renewable">100% Certified Green/Solar Tariff (0g/kWh)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* SECTION 3: LIFESTYLE & HABITS */}
              <div className="space-y-4 text-left">
                <h3 className="text-sm font-semibold text-[#4F6EF7] uppercase tracking-widest border-b border-slate-200 pb-2">
                  3. Lifestyle & Habits
                </h3>

                {/* Flights */}
                <div className="space-y-3 bg-slate-50/50 border border-[#E5E7EB] rounded-xl p-4 md:p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg border text-cyan-600 bg-cyan-50 border-cyan-100">
                        <Plane className="w-5 h-5" />
                      </div>
                      <div>
                        <label className="font-display font-semibold text-slate-700 text-sm md:text-base">
                          Aviation (Flights)
                        </label>
                        <p className="text-3xs text-slate-400">Short or medium haul flights taken per year</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min="0"
                        max="50"
                        value={inputs.flightsPerYear === 0 ? '' : inputs.flightsPerYear}
                        onChange={(e) => handleChange('flightsPerYear', e.target.value)}
                        placeholder="0"
                        className="glass-input w-20 px-3 py-1.5 rounded-lg text-center font-bold text-sm"
                      />
                      <span className="text-xs text-slate-500 font-semibold">flights/yr</span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="1"
                    value={inputs.flightsPerYear}
                    onChange={(e) => handleChange('flightsPerYear', e.target.value)}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#4F6EF7] focus:outline-none"
                  />
                </div>

                {/* Dropdowns for Diet and Waste */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50/50 border border-[#E5E7EB] rounded-xl p-4 md:p-5">
                  
                  {/* Diet Type */}
                  <div className="space-y-2 flex flex-col justify-between">
                    <div className="flex items-center gap-2">
                      <Utensils className="w-4.5 h-4.5 text-[#4F6EF7]" />
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Dietary Profile</label>
                    </div>
                    <select
                      value={inputs.dietType}
                      onChange={(e) => handleChange('dietType', e.target.value)}
                      className="glass-input w-full px-3 py-2 rounded-lg text-xs font-semibold"
                    >
                      <option value="meat">Heavy Meat Diet (~2,500kg CO₂/yr)</option>
                      <option value="balanced">Balanced / Average Diet (~1,700kg CO₂/yr)</option>
                      <option value="vegetarian">Vegetarian (No Meat) (~1,000kg CO₂/yr)</option>
                      <option value="vegan">100% Plant-Based/Vegan (~500kg CO₂/yr)</option>
                    </select>
                  </div>

                  {/* Recycle habits */}
                  <div className="space-y-2 flex flex-col justify-between">
                    <div className="flex items-center gap-2">
                      <Trash2 className="w-4.5 h-4.5 text-[#4F6EF7]" />
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Waste & Recycling</label>
                    </div>
                    <select
                      value={inputs.recycleHabits}
                      onChange={(e) => handleChange('recycleHabits', e.target.value)}
                      className="glass-input w-full px-3 py-2 rounded-lg text-xs font-semibold"
                    >
                      <option value="none">No Recycling / Landfill Waste (0kg offset)</option>
                      <option value="partial">Sort Paper/Glass/Plastics (-200kg offset)</option>
                      <option value="full">Full Recycling & Organic Composting (-500kg offset)</option>
                    </select>
                  </div>

                </div>

              </div>

              <button
                type="submit"
                id="btn-calculate"
                className="w-full py-4 rounded-xl bg-[#4F6EF7] hover:bg-[#3D5AF1] text-white font-bold text-base hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 shadow-md shadow-[#4F6EF7]/20"
              >
                Save & View Analytics Dashboard
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Live Calculation Output Card */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 md:p-8 space-y-6 sticky top-28 bg-[#FFFFFF] border-[#E5E7EB] shadow-lg">
            <div className="text-center space-y-1">
              <span className="text-[#4F6EF7] font-display font-semibold text-xs tracking-wider uppercase">Live Carbon Footprint</span>
              <h3 className="font-display font-bold text-xl text-slate-800">Annual Emissions</h3>
            </div>

            {/* Total display */}
            <div className="flex flex-col items-center justify-center p-8 bg-slate-50 border border-[#E5E7EB] rounded-2xl relative overflow-hidden">
              <div className="absolute w-24 h-24 bg-[#4F6EF7]/5 rounded-full blur-2xl top-0 left-0" />
              
              <span className="font-display font-black text-4xl md:text-5xl text-[#4F6EF7] glow-text-green">
                {(currentEmissions.total / 1000).toFixed(2)}
              </span>
              <span className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-1">Tonnes CO₂ / Year</span>
            </div>

            {/* Breakdown summary */}
            <div className="space-y-4 pt-2 text-left">
              <h4 className="font-display font-bold text-slate-800 text-sm">Emissions Breakdown</h4>
              <div className="space-y-3">
                {[
                  { label: 'Car Commute', val: currentEmissions.car, color: 'bg-rose-500' },
                  { label: 'Bus Transit', val: currentEmissions.bus, color: 'bg-amber-500' },
                  { label: 'Home Utilities', val: currentEmissions.electricity, color: 'bg-yellow-500' },
                  { label: 'Aviation', val: currentEmissions.flights, color: 'bg-cyan-500' },
                  { label: 'Dietary Intake', val: currentEmissions.diet, color: 'bg-emerald-500' },
                  { label: 'Recycling Offset', val: currentEmissions.recycle, color: 'bg-slate-400', isDiscount: true },
                ].map((item, idx) => {
                  const valToShow = item.val;
                  const isDiscount = item.isDiscount;
                  const totalAbs = currentEmissions.car + currentEmissions.bus + currentEmissions.electricity + currentEmissions.flights + currentEmissions.diet;
                  const percent = totalAbs > 0 ? (Math.abs(valToShow) / totalAbs) * 100 : 0;
                  
                  return (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold text-slate-500">
                        <span>{item.label}</span>
                        <span>{isDiscount ? '-' : ''}{(Math.abs(valToShow) / 1000).toFixed(2)} t CO₂ {!isDiscount && `(${Math.round(percent)}%)`}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${item.color} rounded-full transition-all duration-500`}
                          style={{ width: `${Math.min(100, percent)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Note */}
            <div className="bg-[#4F6EF7]/5 border border-[#4F6EF7]/10 rounded-xl p-4 text-xs text-[#4F6EF7] leading-relaxed text-left">
              <strong>Paris Goal:</strong> Aim to keep emissions below 2.00 Tonnes (2,000 kg) per year per person to keep global warming below 1.5°C!
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
