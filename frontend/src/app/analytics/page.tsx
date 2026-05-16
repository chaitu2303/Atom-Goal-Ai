'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function AnalyticsPage() {
  const data = [
    { name: 'Q1', target: 80, actual: 65 },
    { name: 'Q2', target: 85, actual: 75 },
    { name: 'Q3', target: 90, actual: 85 },
    { name: 'Q4', target: 95, actual: 90 }
  ];

  // Mock heatmap data
  const heatmapData = [
    { dept: "Sales", r1: "H", r2: "M", r3: "L" },
    { dept: "Marketing", r1: "M", r2: "L", r3: "H" },
    { dept: "Engineering", r1: "L", r2: "H", r3: "M" },
    { dept: "HR", r1: "L", r2: "L", r3: "L" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          Analytics & Insights
        </h1>
        <p className="text-slate-400 text-sm">Organizational performance trends.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl backdrop-blur-sm p-6">
          <h2 className="text-xl font-semibold mb-4">Quarter-wise Trends</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  labelStyle={{ color: '#94a3b8' }}
                />
                <Bar dataKey="actual" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" fill="#10b981" radius={[4, 4, 0, 0]} opacity={0.5} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Heatmap */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl backdrop-blur-sm p-6">
          <h2 className="text-xl font-semibold mb-4">Department Heatmap (Risk)</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-2 text-center text-xs font-medium text-slate-500">
              <div>Department</div>
              <div>Goal Setup</div>
              <div>Execution</div>
              <div>Completion</div>
            </div>
            {heatmapData.map((row, index) => (
              <div key={index} className="grid grid-cols-4 gap-2 items-center text-center">
                <div className="text-sm font-medium text-left">{row.dept}</div>
                <div className={`p-3 rounded-md text-xs font-bold ${
                  row.r1 === 'H' ? 'bg-red-500/20 text-red-400' :
                  row.r1 === 'M' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-emerald-500/20 text-emerald-400'
                }`}>{row.r1}</div>
                <div className={`p-3 rounded-md text-xs font-bold ${
                  row.r2 === 'H' ? 'bg-red-500/20 text-red-400' :
                  row.r2 === 'M' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-emerald-500/20 text-emerald-400'
                }`}>{row.r2}</div>
                <div className={`p-3 rounded-md text-xs font-bold ${
                  row.r3 === 'H' ? 'bg-red-500/20 text-red-400' :
                  row.r3 === 'M' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-emerald-500/20 text-emerald-400'
                }`}>{row.r3}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
