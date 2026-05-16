'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Key, List, Lock, Settings, Users } from 'lucide-react';

export default function AdminDashboard() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3Nzg5NTQyOTQsInN1YiI6ImI3OGNiYTI5LTY5NzQtNDdmMS04YTM3LTgyZTM5YzdhMDlhMyIsInJvbGUiOiJhZG1pbiJ9.QabsfUzskm8hUlde9qyZZD4RSlmsUcugukuiFvWJwEM";
      try {
        const res = await fetch("http://localhost:8000/api/v1/admin/audit-logs", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (Array.isArray(data)) {
          setLogs(data);
        }
      } catch (error) {
        console.error("Failed to fetch logs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-sky-50 text-stone-900 p-8 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-sky-50 text-stone-900 p-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">
            Admin Dashboard
          </h1>
          <p className="text-stone-600 text-sm">System controls and audit logs.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-sky-50 transition-colors text-sm font-medium border border-sky-200 shadow-sm text-stone-700">
          <Settings className="w-4 h-4" /> System Settings
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-stone-900">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-lg hover:bg-sky-50 transition-colors border border-sky-100 text-sm font-medium text-stone-700">
                <Lock className="w-4 h-4 text-amber-600" /> Unlock Employee Goals
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-lg hover:bg-sky-50 transition-colors border border-sky-100 text-sm font-medium text-stone-700">
                <Key className="w-4 h-4 text-blue-600" /> Create Shared KPI
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-lg hover:bg-sky-50 transition-colors border border-sky-100 text-sm font-medium text-stone-700">
                <AlertTriangle className="w-4 h-4 text-red-600" /> Escalation Controls
              </button>
            </div>
          </div>

          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-stone-900">System Status</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-stone-500 font-medium">Total Employees</span>
                <span className="font-semibold text-stone-900">1,240</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500 font-medium">Active Goals</span>
                <span className="font-semibold text-stone-900">3,450</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500 font-medium">Pending Approvals</span>
                <span className="font-semibold text-stone-900">124</span>
              </div>
            </div>
          </div>
        </div>

        {/* Audit Logs */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-sky-200 rounded-xl p-6 h-full shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-stone-900">Audit Logs</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700 transition-colors font-medium">View All</button>
            </div>
            
            {logs.length === 0 ? (
              <div className="text-center text-stone-500 py-4">
                No audit logs found.
              </div>
            ) : (
              <div className="space-y-4">
                {logs.map((log, index) => (
                  <motion.div 
                    key={log.id} 
                    className="border-b border-sky-100 pb-4 last:border-0 last:pb-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${
                          log.action === 'escalation' ? 'bg-red-600' :
                          log.action === 'create_kpi' ? 'bg-blue-600' :
                          'bg-amber-600'
                        }`} />
                        <p className="font-medium text-sm text-stone-900">{log.action.toUpperCase()}</p>
                      </div>
                      <span className="text-xs text-stone-500 font-medium">{new Date(log.created_at).toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-stone-600 mb-1 font-medium">By User ID: {log.changed_by.substring(0, 8)}... for {log.target_type}</p>
                    <p className="text-xs text-stone-500 bg-sky-50 p-2 rounded mt-1">{JSON.stringify(log.new_value)}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
