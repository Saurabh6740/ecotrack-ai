import React, { useState } from 'react';
import { BrainCircuit, Sparkles, AlertTriangle, ArrowUpRight, HelpCircle, Check } from 'lucide-react';
import { getAIAdvisorTips } from '../utils/calculatorHelper';

export default function AIAdvisor({ emissions }) {
  const tips = getAIAdvisorTips(emissions, emissions.total);
  const [selectedTip, setSelectedTip] = useState(null);
  const [plannedTasks, setPlannedTasks] = useState({});

  const toggleTaskPlanned = (idx) => {
    setPlannedTasks(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const getImpactBadgeColor = (impact) => {
    switch (impact) {
      case 'High': return 'bg-rose-50 border-rose-200 text-rose-700';
      case 'Medium': return 'bg-amber-50 border-amber-200 text-amber-700';
      case 'Low': return 'bg-emerald-50 border-emerald-200 text-emerald-700';
      default: return 'bg-slate-50 border-slate-200 text-slate-700';
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      
      {/* Header Panel */}
      <div className="glass-card rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden bg-white border border-[#E5E7EB] shadow-sm">
        <div className="absolute top-0 left-0 w-32 h-32 bg-[#4F6EF7]/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4F6EF7]/10 border border-[#4F6EF7]/20 text-xs text-[#4F6EF7] font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Powered Suggestions</span>
          </div>
          <div className="space-y-2">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-800">
              Personalized EcoAdvisor AI
            </h2>
            <p className="text-slate-500 text-sm md:text-base max-w-xl">
              EcoTrack AI analyses your carbon outputs and matches consumption levels with optimal carbon reduction tasks.
            </p>
          </div>
        </div>

        {/* AI Agent Status Icon */}
        <div className="flex flex-col items-center justify-center p-6 bg-slate-50 border border-[#E5E7EB] rounded-2xl text-center w-full md:w-56 shrink-0 relative overflow-hidden">
          <div className="w-12 h-12 bg-[#4F6EF7]/10 rounded-full flex items-center justify-center border border-[#4F6EF7]/30 relative">
            <BrainCircuit className="w-6 h-6 text-[#4F6EF7] animate-pulse" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-blue-500 rounded-full border border-white animate-ping" />
          </div>
          <span className="text-slate-700 font-bold text-xs mt-3 uppercase tracking-wide">Advisor Status</span>
          <span className="text-[#4F6EF7] font-semibold text-2xs uppercase tracking-widest mt-0.5 font-bold">Online & Analyzing</span>
        </div>
      </div>

      {/* Main Suggestions grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recommendation Cards */}
        <div className="lg:col-span-2 space-y-4 text-left">
          <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
            Priority Action Plans
            {tips.length > 0 && tips[0].title !== 'Start Tracking!' && (
              <span className="text-3xs font-semibold px-2 py-0.5 rounded bg-rose-50 border border-rose-200 text-rose-700 uppercase tracking-widest flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Urgent
              </span>
            )}
          </h3>

          <div className="space-y-4">
            {tips.map((tip, idx) => {
              const isPlanned = plannedTasks[idx];
              return (
                <div 
                  key={idx} 
                  className={`glass-card rounded-xl p-5 flex flex-col justify-between gap-4 transition-all duration-300 hover:border-[#4F6EF7]/40 border-l-4 ${
                    idx === 0 && tip.title !== 'Start Tracking!' ? 'border-l-rose-500' : 'border-l-[#4F6EF7]'
                  } bg-white border border-[#E5E7EB] shadow-xs`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2 text-left">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[#4F6EF7] font-display font-semibold text-xs tracking-wider uppercase">
                          {tip.category}
                        </span>
                        <span className={`px-2 py-0.5 rounded border text-3xs font-bold uppercase ${getImpactBadgeColor(tip.impact)}`}>
                          {tip.impact} Impact
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-base text-slate-800">{tip.title}</h4>
                      <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{tip.tip}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                    <button
                      onClick={() => setSelectedTip(tip)}
                      className="text-2xs font-semibold text-[#4F6EF7] hover:text-[#3D5AF1] flex items-center gap-1"
                    >
                      Learn Science Behind This
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {tip.title !== 'Start Tracking!' && (
                      <button
                        onClick={() => toggleTaskPlanned(idx)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-2xs font-bold transition-all border ${
                          isPlanned
                            ? 'bg-[#4F6EF7] border-[#4F6EF7] text-white shadow-xs'
                            : 'bg-slate-50 border-[#E5E7EB] text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {isPlanned ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                            Added to Plan
                          </>
                        ) : (
                          'Add to Plan'
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Informational Widget panel */}
        <div className="space-y-6 text-left">
          <div className="glass-card rounded-xl p-5 md:p-6 space-y-6 bg-white border border-[#E5E7EB] shadow-sm">
            <h3 className="font-display font-bold text-base text-slate-800 flex items-center gap-2">
              Carbon Impact Insights
              <HelpCircle className="w-4 h-4 text-slate-400" />
            </h3>

            <div className="space-y-4">
              <div className="bg-slate-50 border border-[#E5E7EB] rounded-lg p-4 space-y-2">
                <span className="font-bold text-xs text-slate-700">The Power of Action</span>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Small daily alterations make a cumulative difference. If 1,000 households switched to LED lighting, we could offset over 300 tonnes of greenhouse gases annually!
                </p>
              </div>

              <div className="bg-slate-50 border border-[#E5E7EB] rounded-lg p-4 space-y-2">
                <span className="font-bold text-xs text-slate-700">Grid Coefficient Information</span>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Energy grids rely heavily on local fuel composition. In countries using coal energy, electrical items generate triple the carbon outputs compared to grids operating with wind or hydro power.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Science Modal */}
      {selectedTip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="glass-card rounded-2xl p-6 md:p-8 max-w-md w-full space-y-6 border border-[#E5E7EB] shadow-2xl relative bg-white">
            <div className="space-y-2 text-left">
              <div className="flex items-center justify-between">
                <span className="text-[#4F6EF7] font-display font-semibold text-xs tracking-wider uppercase">
                  Climate Science
                </span>
                <button
                  onClick={() => setSelectedTip(null)}
                  className="px-2.5 py-1 text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all"
                >
                  Close
                </button>
              </div>
              <h4 className="font-display font-bold text-lg text-slate-800">{selectedTip.title}</h4>
            </div>

            <div className="space-y-4 text-xs md:text-sm text-slate-600 leading-relaxed text-left">
              <p>
                Carbon dioxide (CO₂) represents a heat-trapping greenhouse gas that builds in the upper atmosphere. Reductions directly prevent ambient heat retention.
              </p>
              <p className="bg-[#4F6EF7]/5 border border-[#4F6EF7]/10 rounded-lg p-3 text-[#4F6EF7]">
                <strong>Expected Impact:</strong> implementing the <em>"{selectedTip.title}"</em> protocol mitigates key fuel and load cycles, preventing direct carbon warming pathways.
              </p>
            </div>

            <button
              onClick={() => setSelectedTip(null)}
              className="w-full py-2.5 rounded-xl bg-[#4F6EF7] hover:bg-[#3D5AF1] text-white font-bold text-sm transition-all"
            >
              Understand & Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
