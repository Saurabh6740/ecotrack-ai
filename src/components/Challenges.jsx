import React, { useState, useEffect } from 'react';
import { ShieldAlert, Award, CheckCircle, RotateCcw, Zap, Bike, Droplet, Coffee, Power, Trash2 } from 'lucide-react';

const INITIAL_CHALLENGES = [
  {
    id: 'ch1',
    title: 'Use bicycle or walk today',
    description: 'Replace short car transit loops (under 5 km) with healthy walking or zero-emission cycling.',
    icon: Bike,
    points: 15,
    difficulty: 'Medium',
    category: 'Transportation'
  },
  {
    id: 'ch2',
    title: 'Turn off standby electronics',
    description: 'Unplug television consoles, chargers, and computer blocks to stop idle load loops.',
    icon: Power,
    points: 10,
    difficulty: 'Easy',
    category: 'Home Energy'
  },
  {
    id: 'ch3',
    title: 'Carry a reusable bottle',
    description: 'Avoid buying single-use PET plastic bottles today. Use steel or glass reusable containers.',
    icon: Coffee,
    points: 10,
    difficulty: 'Easy',
    category: 'Waste'
  },
  {
    id: 'ch4',
    title: 'Reduce shower time under 5m',
    description: 'Shorten hot water cycles to save both water volume and boiler heating electrical load.',
    icon: Droplet,
    points: 15,
    difficulty: 'Medium',
    category: 'Water'
  },
  {
    id: 'ch5',
    title: 'Eat a fully plant-based day',
    description: 'Skip meats and dairy products. Plant proteins emit up to 90% less CO2 during production.',
    icon: Zap,
    points: 20,
    difficulty: 'Hard',
    category: 'Lifestyle'
  },
  {
    id: 'ch6',
    title: 'Sort and recycle properly',
    description: 'Ensure plastic, paper, and compost layers are correctly isolated to optimize waste cycles.',
    icon: Trash2,
    points: 10,
    difficulty: 'Easy',
    category: 'Waste'
  }
];

export default function Challenges() {
  const [challenges, setChallenges] = useState(() => {
    const saved = localStorage.getItem('ecotrack_challenges');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map(c => {
          const matched = INITIAL_CHALLENGES.find(ic => ic.id === c.id);
          return {
            ...c,
            icon: matched ? matched.icon : Zap
          };
        });
      } catch (e) {
        return INITIAL_CHALLENGES;
      }
    }
    return INITIAL_CHALLENGES;
  });

  const [points, setPoints] = useState(() => {
    const saved = localStorage.getItem('ecotrack_points');
    return saved ? parseInt(saved) : 0;
  });

  useEffect(() => {
    const serializable = challenges.map(({ id, title, description, points, difficulty, category, completed }) => ({
      id, title, description, points, difficulty, category, completed
    }));
    localStorage.setItem('ecotrack_challenges', JSON.stringify(serializable));
    localStorage.setItem('ecotrack_points', points.toString());
  }, [challenges, points]);

  const handleToggle = (id) => {
    setChallenges(prev =>
      prev.map(ch => {
        if (ch.id === id) {
          const nextState = !ch.completed;
          setPoints(p => p + (nextState ? ch.points : -ch.points));
          return { ...ch, completed: nextState };
        }
        return ch;
      })
    );
  };

  const handleReset = () => {
    setChallenges(INITIAL_CHALLENGES.map(ch => ({ ...ch, completed: false })));
    setPoints(0);
  };

  const completedCount = challenges.filter(c => c.completed).length;
  const progressPercent = Math.round((completedCount / challenges.length) * 100);

  const getDifficultyColor = (diff) => {
    switch (diff) {
      case 'Easy': return 'bg-emerald-50 border-emerald-200 text-emerald-700';
      case 'Medium': return 'bg-amber-50 border-amber-200 text-amber-700';
      case 'Hard': return 'bg-rose-50 border-rose-200 text-rose-700';
      default: return 'bg-slate-50 border-slate-200 text-slate-700';
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      
      {/* Header and Points Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Challenge details banner */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-6 bg-white border border-[#E5E7EB] shadow-sm">
          <div className="space-y-3 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4F6EF7]/10 border border-[#4F6EF7]/20 text-xs text-[#4F6EF7] font-semibold tracking-wide">
              <ShieldAlert className="w-4 h-4" />
              <span>Daily Eco Missions</span>
            </div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-800">
              Sustainability Challenges
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Complete these direct, simple tasks daily to cultivate strong green lifestyle habits. Check off completed items to receive virtual Eco-Points and boost your tracker rank.
            </p>
          </div>

          {/* Progress bar */}
          <div className="space-y-2 text-left">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-600">
              <span>Daily Progress ({completedCount} / {challenges.length})</span>
              <span>{progressPercent}% Done</span>
            </div>
            <div className="w-full h-3 bg-slate-100 border border-slate-200 rounded-full overflow-hidden p-0.5">
              <div 
                className="h-full bg-gradient-to-r from-[#4F6EF7] to-indigo-500 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Gamified Points Status */}
        <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-between text-center space-y-4 bg-white border border-[#E5E7EB] shadow-sm">
          <div className="space-y-1">
            <h3 className="font-display font-bold text-lg text-slate-800">Virtual Eco Points</h3>
            <p className="text-slate-500 text-3xs uppercase tracking-wider">Earned through verified active challenges</p>
          </div>

          <div className="flex flex-col items-center justify-center p-5 bg-slate-50 border border-[#E5E7EB] rounded-2xl w-full">
            <span className="font-display font-black text-4xl text-[#4F6EF7] glow-text-green">
              {points}
            </span>
            <span className="text-slate-500 text-2xs uppercase font-bold tracking-widest mt-1">Eco-Credits</span>
          </div>

          <button
            onClick={handleReset}
            className="text-2xs font-semibold text-slate-500 hover:text-rose-600 flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Today's Scores
          </button>
        </div>

      </div>

      {/* Challenges list */}
      <div className="space-y-4">
        <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2 text-left">
          Available Tasks
        </h3>

        {/* Complete Trophy Badge */}
        {progressPercent === 100 && (
          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 font-semibold text-sm flex items-center gap-3 animate-pulse">
            <Award className="w-6 h-6 animate-bounce" />
            <span>Green Hero Alert! You successfully completed all daily tasks! You are an inspiration for sustainability!</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {challenges.map((ch) => {
            return (
              <div 
                key={ch.id}
                onClick={() => handleToggle(ch.id)}
                className={`glass-card rounded-xl p-5 flex items-start gap-4 cursor-pointer select-none transition-all duration-300 ${
                  ch.completed 
                    ? 'border-emerald-200 bg-emerald-50/20' 
                    : 'hover:border-slate-300 bg-white'
                }`}
              >
                {/* Completed status icon */}
                <div className="shrink-0 pt-0.5">
                  {ch.completed ? (
                    <CheckCircle className="w-6 h-6 text-emerald-600 fill-emerald-50" />
                  ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-slate-300 hover:border-slate-400 transition-colors" />
                  )}
                </div>

                {/* Challenge texts */}
                <div className="text-left space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-3xs font-semibold px-1.5 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-500 uppercase tracking-widest">
                      {ch.category}
                    </span>
                    <span className={`text-3xs font-semibold px-1.5 py-0.5 rounded border uppercase tracking-wider ${getDifficultyColor(ch.difficulty)}`}>
                      {ch.difficulty}
                    </span>
                    <span className="text-[#4F6EF7] font-display font-bold text-xs ml-auto">
                      +{ch.points} Points
                    </span>
                  </div>
                  <h4 className={`font-display font-bold text-sm md:text-base ${ch.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                    {ch.title}
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {ch.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
