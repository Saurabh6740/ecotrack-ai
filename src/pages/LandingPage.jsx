import React from 'react';
import { Calculator, BarChart3, BrainCircuit, ShieldCheck, Leaf, ArrowRight, TrendingDown } from 'lucide-react';

export default function LandingPage({ setActiveTab }) {
  const features = [
    {
      icon: Calculator,
      title: 'Carbon Calculator',
      description: 'Input your transport, flights, and home energy details to see your footprint instantly.',
      color: 'text-[#4F6EF7] bg-[#4F6EF7]/10 border-[#4F6EF7]/20'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Interact with interactive pie, bar, and trend charts showing where emissions arise and how they decline.',
      color: 'text-cyan-600 bg-cyan-500/10 border-cyan-500/20'
    },
    {
      icon: BrainCircuit,
      title: 'AI Sustainability Advisor',
      description: 'Get tailored, actionable, high-impact suggestions based on your highest emission categories.',
      color: 'text-indigo-600 bg-indigo-500/10 border-indigo-500/20'
    },
    {
      icon: ShieldCheck,
      title: 'Daily Eco Challenges',
      description: 'Enroll in small daily sustainability tasks and mark them complete to gamify your eco-score.',
      color: 'text-emerald-600 bg-emerald-500/10 border-emerald-500/20'
    }
  ];

  return (
    <div className="flex flex-col items-center w-full px-6 py-12 md:py-20 space-y-20 max-w-6xl mx-auto overflow-hidden">
      {/* Hero Section */}
      <section className="text-center space-y-8 max-w-3xl relative animate-slide-up">
        {/* Decorative background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#4F6EF7]/5 rounded-full blur-[100px] pointer-events-none -z-10" />

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E5E7EB] text-xs md:text-sm text-[#4F6EF7] font-medium tracking-wide shadow-2xs">
          <TrendingDown className="w-4 h-4" />
          <span>Track, Analyze, and Reduce CO₂ Emissions</span>
        </div>

        <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight leading-tight md:leading-none text-slate-900">
          Empower Your Journey to a{' '}
          <span className="bg-gradient-to-r from-[#4F6EF7] via-[#3D5AF1] to-cyan-500 bg-clip-text text-transparent">
            Net-Zero
          </span>{' '}
          Future
        </h1>

        <p className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          EcoTrack AI analyzes your daily travel, home utility consumption, and flight history to deliver personalized sustainability advice and gamified eco-challenges.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => setActiveTab('calculator')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#4F6EF7] hover:bg-[#3D5AF1] text-white font-bold text-base transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#4F6EF7]/25 hover:scale-102"
          >
            Calculate Your Footprint
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => setActiveTab('challenges')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border border-[#E5E7EB] text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-semibold text-base transition-all duration-300 shadow-2xs"
          >
            View Daily Challenges
          </button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full space-y-12 animate-fade-in">
        <div className="text-center space-y-3">
          <h2 className="font-display font-bold text-2xl md:text-4xl text-slate-900">
            Intelligent Carbon Tracking Features
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm md:text-base">
            Everything you need to monitor, analyze, and offset your carbon footprint in one elegant interface.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div 
                key={idx} 
                className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-[#4F6EF7]/30 transition-all duration-300 hover:-translate-y-1 text-left"
              >
                <div className="space-y-4">
                  <div className={`p-3 w-fit rounded-xl border ${feature.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900">{feature.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Impact/Stats Section */}
      <section className="w-full glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden animate-fade-in text-left">
        {/* Background decoration */}
        <div className="absolute -bottom-10 -right-10 w-[200px] h-[200px] bg-blue-500/5 rounded-full blur-[80px]" />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex p-2 bg-[#4F6EF7]/15 rounded-xl border border-[#4F6EF7]/30 w-fit text-[#4F6EF7]">
              <Leaf className="w-6 h-6" />
            </div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-900">
              Why Track Your Carbon Footprint?
            </h2>
            <p className="text-slate-500 text-sm md:text-base max-w-xl leading-relaxed">
              Global carbon levels are at an all-time high. The average global citizen generates around 4.7 tonnes of CO₂ annually, while the target to keep warming below 1.5°C is under 2.0 tonnes. Tracking is the first step toward conscious, meaningful reduction.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center bg-slate-50 border border-[#E5E7EB] rounded-2xl p-6 text-center space-y-2">
            <span className="font-display font-extrabold text-5xl bg-gradient-to-r from-[#4F6EF7] to-cyan-600 bg-clip-text text-transparent">
              -30%
            </span>
            <span className="text-slate-800 font-bold text-sm">Potential Emissions Saved</span>
            <span className="text-slate-500 text-xs">When users track footprint and follow AI suggestions regularly.</span>
          </div>
        </div>
      </section>
    </div>
  );
}
