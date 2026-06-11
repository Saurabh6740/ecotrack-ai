import React, { useState } from 'react';
import { Leaf, Menu, X, Calculator, BarChart3, BrainCircuit, ShieldAlert } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'calculator', label: 'Calculator', icon: Calculator },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'advisor', label: 'AI Advisor', icon: BrainCircuit },
    { id: 'challenges', label: 'Eco Challenges', icon: ShieldAlert },
  ];

  return (
    <nav className="sticky top-4 z-50 w-full max-w-6xl mx-auto px-4">
      <div className="glass-card rounded-2xl md:rounded-full px-6 py-4 flex items-center justify-between shadow-lg bg-white border border-[#E5E7EB] backdrop-blur-md">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setActiveTab('landing')}
        >
          <div className="p-2 bg-[#4F6EF7]/10 rounded-xl border border-[#4F6EF7]/20 group-hover:bg-[#4F6EF7]/20 transition-all duration-300">
            <Leaf className="w-5 h-5 text-[#4F6EF7]" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-[#4F6EF7] to-[#3D5AF1] bg-clip-text text-transparent">
            EcoTrack <span className="text-slate-800">AI</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#4F6EF7] text-white font-semibold shadow-md shadow-[#4F6EF7]/20'
                    : 'text-slate-500 hover:text-[#4F6EF7] hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Desktop Call to Action */}
        <div className="hidden md:block">
          <button 
            onClick={() => setActiveTab('calculator')}
            className="px-5 py-2.5 rounded-full bg-[#4F6EF7] hover:bg-[#3D5AF1] text-white font-semibold text-sm transition-all duration-200 shadow-sm"
          >
            Start Calculator
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-all"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 glass-card rounded-2xl p-4 flex flex-col gap-2 bg-white border border-[#E5E7EB] shadow-lg">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left text-base font-medium transition-all ${
                  isActive
                    ? 'bg-[#4F6EF7] text-white font-semibold shadow-sm'
                    : 'text-slate-600 hover:text-[#4F6EF7] hover:bg-slate-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => {
              setActiveTab('calculator');
              setIsOpen(false);
            }}
            className="mt-2 w-full py-3 rounded-xl bg-[#4F6EF7] hover:bg-[#3D5AF1] text-white font-semibold text-center text-sm shadow-sm transition-all"
          >
            Start Calculator
          </button>
        </div>
      )}
    </nav>
  );
}
