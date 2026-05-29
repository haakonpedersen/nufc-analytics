'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, Shield, Goal, Star } from 'lucide-react';

// Historical Newcastle United Data
const seasonData = [
  { season: '19/20', points: 44, position: 13, goalsScored: 38 },
  { season: '20/21', points: 45, position: 12, goalsScored: 46 },
  { season: '21/22', points: 49, position: 11, goalsScored: 44 }, // Takeover era begins
  { season: '22/23', points: 71, position: 4, goalsScored: 68 },  // UCL Qualification
  { season: '23/24', points: 60, position: 7, goalsScored: 85 },
  { season: '24/25', points: 66, position: 5, goalsScored: 68 },
  { season: '25/26', points: 49, position: 12, goalsScored: 52 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 p-6 md:p-12 font-sans">
      
      {/* Header */}
      <header className="mb-12 border-b border-stone-800 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-white uppercase">
            NUFC <span className="text-amber-500">Analytics</span>
          </h1>
          <p className="text-stone-400 mt-2 text-sm">
            A data project tracking the modern era of Newcastle United.
          </p>
        </div>
        <div className="bg-stone-900 border border-stone-800 px-4 py-2 rounded-lg text-xs font-mono text-stone-400">
          Status: Ready to deploy to Vercel 🚀
        </div>
      </header>

      {/* Quick Insights Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-stone-900 border border-stone-800 p-6 rounded-xl">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Peak Points</span>
            <TrendingUp size={18} className="text-emerald-500" />
          </div>
          <div className="text-3xl font-bold">71</div>
          <p className="text-xs text-stone-500 mt-1">Achieved in 2022/23</p>
        </div>

        <div className="bg-stone-900 border border-stone-800 p-6 rounded-xl">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Highest Finish</span>
            <Shield size={18} className="text-amber-500" />
          </div>
          <div className="text-3xl font-bold">4th</div>
          <p className="text-xs text-stone-500 mt-1">Champions League Spot</p>
        </div>

        <div className="bg-stone-900 border border-stone-800 p-6 rounded-xl">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Most Goals (Season)</span>
            <Goal size={18} className="text-sky-400" />
          </div>
          <div className="text-3xl font-bold">85</div>
          <p className="text-xs text-stone-500 mt-1">Scored in 2023/24</p>
        </div>

        <div className="bg-stone-900 border border-stone-800 p-6 rounded-xl">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Framework</span>
            <Star size={18} className="text-purple-400" />
          </div>
          <div className="text-xl font-bold pt-1">Next.js & Recharts</div>
          <p className="text-xs text-stone-500 mt-1">Vercel Ready Architecture</p>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        
        {/* Chart 1: Points Trend */}
        <div className="bg-stone-900 border border-stone-800 p-6 rounded-xl">
          <h2 className="text-lg font-bold mb-4 text-white">Premier League Points Trend</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={seasonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#292524" />
                <XAxis dataKey="season" stroke="#a8a29e" fontSize={12} />
                <YAxis stroke="#a8a29e" fontSize={12} domain={[30, 80]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c1917', borderColor: '#44403c', color: '#fff' }}
                  itemStyle={{ color: '#f59e0b' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="points" 
                  stroke="#f59e0b" 
                  strokeWidth={3} 
                  activeDot={{ r: 8 }} 
                  name="Points"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Goals Scored */}
        <div className="bg-stone-900 border border-stone-800 p-6 rounded-xl">
          <h2 className="text-lg font-bold mb-4 text-white">Goals Scored per Season</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={seasonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#292524" />
                <XAxis dataKey="season" stroke="#a8a29e" fontSize={12} />
                <YAxis stroke="#a8a29e" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c1917', borderColor: '#44403c', color: '#fff' }}
                  itemStyle={{ color: '#38bdf8' }}
                />
                <Bar dataKey="goalsScored" fill="#38bdf8" radius={[4, 4, 0, 0]} name="Goals" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      <footer className="text-center text-stone-500 text-xs mt-12 border-t border-stone-900 pt-6">
        <p>Howay the Lads • Modify this file at <code className="text-stone-300">src/app/page.js</code></p>
      </footer>
    </div>
  );
}