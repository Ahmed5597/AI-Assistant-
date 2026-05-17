'use client';

import React from 'react';
import { useSimulation } from './SimulationProvider';
import { motion, AnimatePresence } from 'motion/react';
import { Smartphone, Monitor, Home, Search, MessageSquare, Files, Settings, ChevronRight } from 'lucide-react';

export default function DigitalTwin() {
  const { screen } = useSimulation();

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 bg-[#1a1a1a]">
      <div className="relative w-[320px] h-[640px] bg-black rounded-[40px] border-[8px] border-[#333] shadow-2xl overflow-hidden flex flex-col">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#333] rounded-b-2xl z-20" />
        
        {/* Status Bar */}
        <div className="h-8 w-full flex justify-between items-center px-6 pt-2 text-[10px] text-white opacity-60 z-10">
          <span>9:41</span>
          <div className="flex gap-1">
            <span className="w-3 h-3 border border-current rounded-sm" />
            <span className="w-3 h-3 bg-current rounded-full" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen.currentApp}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="absolute inset-0 p-4"
            >
              {screen.currentApp === 'HOME' && (
                <div className="grid grid-cols-4 gap-4 mt-8">
                  {screen.elements.map(el => (
                    <div key={el.id} className="flex flex-col items-center gap-1 group cursor-pointer">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center group-hover:scale-110 transition-transform">
                        {el.label === 'ChatGPT' && <MessageSquare size={24} className="text-emerald-400" />}
                        {el.label === 'Gemini' && <Search size={24} className="text-blue-400" />}
                        {el.label === 'Google Chrome' && <Search size={24} className="text-white" />}
                        {el.label === 'Files' && <Files size={24} className="text-yellow-400" />}
                      </div>
                      <span className="text-[10px] text-white text-center opacity-80">{el.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {screen.currentApp === 'CHATGPT' && (
                <div className="flex flex-col h-full bg-[#1e1e1e] rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
                    <MessageSquare size={16} className="text-emerald-400" />
                    <span className="text-xs font-semibold text-white">ChatGPT</span>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="bg-white/5 rounded-lg p-2 text-[10px] text-white/60">
                      How can I help you today?
                    </div>
                  </div>
                  <div className="mt-auto border-t border-white/10 pt-4 flex gap-2">
                    <div className="flex-1 h-8 bg-white/5 rounded-full px-3 flex items-center text-[10px] text-white/40 italic">
                      Message...
                    </div>
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <ChevronRight size={16} className="text-emerald-500" />
                    </div>
                  </div>
                </div>
              )}

              {screen.currentApp === 'CHROME' && (
                <div className="flex flex-col h-full bg-white rounded-2xl overflow-hidden">
                  <div className="bg-gray-100 p-2 flex items-center gap-2 border-b">
                    <div className="w-2 h-2 rounded-full bg-red-400" />
                    <div className="w-2 h-2 rounded-full bg-yellow-400" />
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    <div className="flex-1 h-5 bg-white rounded-md border text-[8px] flex items-center px-2 text-gray-400">
                      google.com
                    </div>
                  </div>
                  <div className="flex-1 p-4 flex flex-col items-center justify-center gap-4">
                    <div className="text-2xl font-bold italic text-gray-300">Browser</div>
                    <div className="w-full h-8 bg-gray-50 border rounded-full flex items-center px-4 gap-2">
                      <Search size={12} className="text-gray-300" />
                      <span className="text-[10px] text-gray-300">Searching...</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Home Indicator */}
        <div className="h-10 w-full flex justify-center items-end pb-2">
          <div className="w-32 h-1 bg-white/20 rounded-full" />
        </div>
      </div>

      <div className="mt-8 flex items-center gap-4 text-white/40 text-xs font-mono uppercase tracking-widest">
        <Monitor size={14} />
        <span>Live Device Stream</span>
        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
      </div>
    </div>
  );
}
