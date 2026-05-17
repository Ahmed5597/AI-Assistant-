'use client';

import React, { useState } from 'react';
import { useSimulation } from './SimulationProvider';
import { Terminal, Send, Play, RotateCcw, Brain, Activity, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function CommandCenter() {
  const { operator, startWorkflow, executeNextStep, resetSimulation } = useSimulation();
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    startWorkflow(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] text-[#e0e0e0] font-mono border-l border-white/10">
      {/* Header */}
      <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/40 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Zap className="text-emerald-500" size={20} />
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-500">OmniOperate Alpha</h2>
            <p className="text-[10px] text-white/40 uppercase tracking-tighter">Autonomous Simulation Instance: V3-902</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={resetSimulation}
            className="p-2 hover:bg-white/5 rounded-md transition-colors text-white/40 hover:text-white"
            title="Reset Simulation"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        
        {/* Status Metrics */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2 text-white/40">
              <Brain size={14} />
              <span className="text-[10px] uppercase font-bold tracking-wider">AI Cognition</span>
            </div>
            <div className="text-xl font-bold text-white">
              {operator.isExecuting ? 'ACTIVE' : 'IDLE'}
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2 text-white/40">
              <Activity size={14} />
              <span className="text-[10px] uppercase font-bold tracking-wider">Execution Log</span>
            </div>
            <div className="text-xl font-bold text-white leading-none">
              {operator.steps.filter(s => s.status === 'COMPLETED').length}/{operator.steps.length}
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2 text-white/40">
              <ShieldCheck size={14} />
              <span className="text-[10px] uppercase font-bold tracking-wider">Safety Status</span>
            </div>
            <div className="text-xl font-bold text-emerald-500 leading-none">
              NOMINAL
            </div>
          </div>
        </div>

        {/* Multi-App Automation Display */}
        {operator.steps.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs uppercase font-bold tracking-widest text-white/60">Execution Pipeline</h3>
              {operator.isExecuting && (
                <button 
                  onClick={executeNextStep}
                  className="px-3 py-1 bg-emerald-500 text-black text-[10px] font-bold uppercase rounded flex items-center gap-2 hover:bg-emerald-400 transition-colors"
                >
                  <Play size={10} fill="currentColor" />
                  Advance Sequence
                </button>
              )}
            </div>
            <div className="space-y-2">
              {operator.steps.map((step, idx) => (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex items-start gap-4 p-3 rounded-lg border leading-relaxed ${
                    step.status === 'COMPLETED' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200' :
                    step.status === 'IN_PROGRESS' ? 'bg-blue-500/10 border-blue-500/30 text-blue-200' :
                    'bg-white/5 border-white/10 text-white/30'
                  }`}
                >
                  <div className="mt-1">
                    {step.status === 'COMPLETED' ? '✓' : step.status === 'IN_PROGRESS' ? '●' : '○'}
                  </div>
                  <div className="flex-1">
                    <div className="text-[11px] font-medium">{step.description}</div>
                    {step.status === 'IN_PROGRESS' && (
                      <div className="mt-2 h-1 w-full bg-blue-500/20 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-blue-500"
                          animate={{ width: ['0%', '100%'] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* System Logs */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white/60">
            <Terminal size={14} />
            <h3 className="text-xs uppercase font-bold tracking-widest">System Log</h3>
          </div>
          <div className="bg-black/60 border border-white/5 rounded-xl p-4 font-mono text-[10px] h-[200px] overflow-y-auto space-y-1 scroller-thin">
            {operator.logs.map((log, idx) => (
              <div key={idx} className="opacity-80">
                <span className="text-white/20 select-none mr-2">[{idx.toString().padStart(3, '0')}]</span>
                {log}
              </div>
            ))}
            {operator.isExecuting && (
              <div className="animate-pulse text-emerald-500">_</div>
            )}
          </div>
        </div>
      </div>

      {/* Input Section */}
      <div className="p-6 bg-black/40 border-t border-white/10">
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={operator.isExecuting}
            placeholder={operator.isExecuting ? "Operator is busy..." : "Enter autonomous command (e.g., 'Open ChatGPT and summarize files')"}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 pr-14 text-sm focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-white/20 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={operator.isExecuting || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-emerald-500 rounded-lg text-black hover:bg-emerald-400 disabled:opacity-50 disabled:bg-gray-700 transition-all"
          >
            <Send size={18} />
          </button>
        </form>
        <div className="mt-4 flex gap-4 text-[9px] uppercase tracking-widest text-white/20 justify-center">
          <span className="flex items-center gap-1"><ShieldCheck size={10} /> Secure Sandbox</span>
          <span className="flex items-center gap-1"><Activity size={10} /> low Latency</span>
          <span className="flex items-center gap-1"><Terminal size={10} /> Accessibility Bridge</span>
        </div>
      </div>
    </div>
  );
}
