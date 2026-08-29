'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Radio, Users, Activity, Flame, Calendar, TrendingUp, Globe, CloudRain, Sun, Zap } from 'lucide-react';

interface VisualProps {
  active?: boolean;
}

export function RoomSyncVisual({ active = false }: VisualProps) {
  return (
    <div className="relative w-full h-full min-h-[220px] rounded-xl bg-[#070b14] border border-slate-800/80 p-5 flex flex-col justify-between overflow-hidden universe-grid">
      {/* Top Header Telemetry */}
      <div className="flex items-center justify-between font-mono-code text-[11px] text-sky-400">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="font-semibold uppercase">ROOM.SYNC // LATENCY: 14ms</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 border border-sky-500/20">
          HOST ACTIVE
        </span>
      </div>

      {/* Host -> User -> User -> User Sync Flow Diagram */}
      <div className="my-auto py-4">
        <div className="grid grid-cols-4 gap-2 text-center font-mono-code text-[10px]">
          {/* Host Node */}
          <div className="p-2.5 rounded-lg bg-sky-500/15 border border-sky-400/40 text-sky-300 flex flex-col items-center gap-1 shadow-[0_0_15px_rgba(14,165,233,0.15)]">
            <Radio className="w-4 h-4 text-sky-400" />
            <span className="font-bold">HOST</span>
            <span className="text-[9px] text-sky-400/80">0ms DELAY</span>
          </div>

          {/* User Node 1 */}
          <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300 flex flex-col items-center gap-1">
            <Users className="w-4 h-4 text-indigo-400" />
            <span className="font-bold">USER_01</span>
            <span className="text-[9px] text-slate-500">12ms SYNC</span>
          </div>

          {/* User Node 2 */}
          <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300 flex flex-col items-center gap-1">
            <Users className="w-4 h-4 text-indigo-400" />
            <span className="font-bold">USER_02</span>
            <span className="text-[9px] text-slate-500">14ms SYNC</span>
          </div>

          {/* User Node 3 */}
          <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300 flex flex-col items-center gap-1">
            <Users className="w-4 h-4 text-indigo-400" />
            <span className="font-bold">USER_03</span>
            <span className="text-[9px] text-slate-500">16ms SYNC</span>
          </div>
        </div>

        {/* Animated Waveform Equalizer Line */}
        <div className="mt-4 flex items-center justify-between gap-1 h-8 px-2 bg-slate-950/80 rounded-lg border border-slate-800/80">
          {[40, 75, 55, 90, 65, 30, 85, 100, 60, 45, 80, 95, 70, 50, 85, 40].map((h, i) => (
            <motion.div
              key={i}
              animate={{ height: active ? [`${h * 0.3}%`, `${h}%`, `${h * 0.4}%`] : `${h * 0.6}%` }}
              transition={{ duration: 1.2, repeat: Infinity, repeatType: 'mirror', delay: i * 0.05 }}
              className="flex-1 bg-gradient-to-t from-sky-500 to-indigo-400 rounded-full"
            />
          ))}
        </div>
      </div>

      {/* Footer Metadata */}
      <div className="flex items-center justify-between font-mono-code text-[10px] text-slate-500 border-t border-slate-800/80 pt-2">
        <span>SPOTIFY & YOUTUBE STREAMING</span>
        <span className="text-sky-400">10-20 USERS / ROOM</span>
      </div>
    </div>
  );
}

export function HabitFlowVisual({ active = false }: VisualProps) {
  return (
    <div className="relative w-full h-full min-h-[220px] rounded-xl bg-[#070b14] border border-slate-800/80 p-5 flex flex-col justify-between overflow-hidden universe-dots">
      {/* Header Telemetry */}
      <div className="flex items-center justify-between font-mono-code text-[11px] text-emerald-400">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-amber-400" />
          <span className="font-semibold uppercase">HABIT.TRACKER // STREAK: 14 DAYS</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
          94% CONSISTENCY
        </span>
      </div>

      {/* Habit Streak Grid Matrix & Progress Line */}
      <div className="my-auto py-3 space-y-3">
        {/* Habit Days Matrix */}
        <div className="grid grid-cols-7 gap-2">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <span className="font-mono-code text-[10px] text-slate-500">{day}</span>
              <div
                className={`w-7 h-7 rounded-md flex items-center justify-center font-mono-code text-xs font-bold transition-all ${
                  idx < 6
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.15)]'
                    : 'bg-slate-900 text-slate-600 border border-slate-800'
                }`}
              >
                {idx < 6 ? '✓' : '•'}
              </div>
            </div>
          ))}
        </div>

        {/* Mini Analytics Progress Curve */}
        <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center justify-between font-mono-code text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>Monthly Completion Trend</span>
          </div>
          <span className="text-emerald-400 font-bold">+28% vs Last Month</span>
        </div>
      </div>

      {/* Footer Metadata */}
      <div className="flex items-center justify-between font-mono-code text-[10px] text-slate-500 border-t border-slate-800/80 pt-2">
        <span>DAILY / WEEKLY / MONTHLY METRICS</span>
        <span className="text-emerald-400">FASTAPI & POSTGRESQL</span>
      </div>
    </div>
  );
}

export function WeatherWatcherVisual({ active = false }: VisualProps) {
  return (
    <div className="relative w-full h-full min-h-[220px] rounded-xl bg-[#070b14] border border-slate-800/80 p-5 flex flex-col justify-between overflow-hidden universe-grid">
      {/* Header Telemetry */}
      <div className="flex items-center justify-between font-mono-code text-[11px] text-cyan-400">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-cyan-400 animate-spin-slow" />
          <span className="font-semibold uppercase">WEATHER.RADAR // ANOMALY: DETECTED</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
          +2.4°C DEVIATION
        </span>
      </div>

      {/* Atmospheric Weather Radar Diagram */}
      <div className="my-auto py-3 grid grid-cols-3 gap-3">
        <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 font-mono-code text-[10px]">
            <span>TEMP</span>
            <Sun className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="font-heading text-xl font-bold text-slate-100 mt-2">28.5°C</div>
          <div className="text-[10px] font-mono-code text-cyan-400 mt-1">Real-time Telemetry</div>
        </div>

        <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 font-mono-code text-[10px]">
            <span>RAIN</span>
            <CloudRain className="w-3.5 h-3.5 text-sky-400" />
          </div>
          <div className="font-heading text-xl font-bold text-slate-100 mt-2">12 mm</div>
          <div className="text-[10px] font-mono-code text-slate-500 mt-1">Precipitation Index</div>
        </div>

        <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-500/30 flex flex-col justify-between">
          <div className="flex items-center justify-between text-cyan-400 font-mono-code text-[10px]">
            <span>3D SPHERE</span>
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="font-heading text-xl font-bold text-cyan-300 mt-2">WebGL</div>
          <div className="text-[10px] font-mono-code text-cyan-400 mt-1">3D Globe Canvas</div>
        </div>
      </div>

      {/* Footer Metadata */}
      <div className="flex items-center justify-between font-mono-code text-[10px] text-slate-500 border-t border-slate-800/80 pt-2">
        <span>HISTORICAL COMPARISON & OPENWEATHER API</span>
        <span className="text-cyan-400">FLASK & THREE.JS</span>
      </div>
    </div>
  );
}
