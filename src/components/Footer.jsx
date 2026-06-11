import React from 'react';
import { Leaf, Globe, Heart } from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={className}
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Footer({ setActiveTab }) {
  return (
    <footer className="w-full mt-auto border-t border-[#E5E7EB] bg-[#ECEEF5]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4 text-left">
            <div 
              className="flex items-center gap-2 cursor-pointer w-fit"
              onClick={() => setActiveTab('landing')}
            >
              <div className="p-1.5 bg-[#4F6EF7]/10 rounded-lg border border-[#4F6EF7]/20">
                <Leaf className="w-5 h-5 text-[#4F6EF7]" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-[#4F6EF7] to-[#3D5AF1] bg-clip-text text-transparent">
                EcoTrack <span className="text-slate-800">AI</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
              Empowering individuals to measure, understand, and reduce their carbon footprint through intelligent data tracking, AI recommendations, and gamified challenges.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-left">
            <h3 className="font-display font-semibold text-slate-800 text-xs tracking-wider uppercase mb-4">Platform</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <button onClick={() => setActiveTab('calculator')} className="hover:text-[#4F6EF7] transition-colors">
                  Carbon Calculator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-[#4F6EF7] transition-colors">
                  Analytics Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('advisor')} className="hover:text-[#4F6EF7] transition-colors">
                  AI Advisor
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('challenges')} className="hover:text-[#4F6EF7] transition-colors">
                  Eco Challenges
                </button>
              </li>
            </ul>
          </div>

          {/* Developer / Info */}
          <div className="text-left">
            <h3 className="font-display font-semibold text-slate-800 text-xs tracking-wider uppercase mb-4">About</h3>
            <p className="text-sm text-slate-500 mb-4">
              Built with React, Tailwind CSS, and Chart.js. Optimized for green energy monitoring.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white border border-[#E5E7EB] text-slate-500 hover:text-[#4F6EF7] hover:border-[#4F6EF7]/30 transition-all shadow-2xs"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a 
                href="https://saurabh.me" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white border border-[#E5E7EB] text-slate-500 hover:text-[#4F6EF7] hover:border-[#4F6EF7]/30 transition-all shadow-2xs"
                aria-label="Portfolio Website"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#E5E7EB] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} EcoTrack AI. All rights reserved.
          </p>
          <p className="text-slate-500 text-xs flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for a Greener Planet
          </p>
        </div>
      </div>
    </footer>
  );
}
