'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Eye, Filter, Search, X } from 'lucide-react';

export default function ManagerDashboard() {
  const [pendingGoals, setPendingGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApprovals = async () => {
      const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3Nzg5NTQyOTQsInN1YiI6IjU1ODBhYTJmLTM2YmQtNDdkZC1hZmNhLTRlZTM2Y2EyYTJiZCIsInJvbGUiOiJtYW5hZ2VyIn0.g9nYpAoqjoELrlqXB3L7CVAWUhJIHBMprmhBGkCtCys";
      try {
        const res = await fetch("http://localhost:8000/api/v1/manager/approvals", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (Array.isArray(data)) {
          setPendingGoals(data);
        }
      } catch (error) {
        console.error("Failed to fetch approvals:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApprovals();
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
            Manager Dashboard
          </h1>
          <p className="text-stone-600 text-sm">Review approvals and team performance.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
            <input 
              type="text" 
              placeholder="Search employees..." 
              className="bg-white border border-sky-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-400 transition-colors shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-sky-50 transition-colors text-sm font-medium border border-sky-200 shadow-sm text-stone-700">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pending Approvals */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-stone-900">Pending Approvals</h2>
            
            {pendingGoals.length === 0 ? (
              <div className="text-center text-stone-500 py-4">
                No pending approvals found.
              </div>
            ) : (
              <div className="space-y-4">
                {pendingGoals.map((goal, index) => (
                  <motion.div 
                    key={goal.id} 
                    className="border border-sky-100 rounded-lg p-4 flex justify-between items-center bg-sky-50/50"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div>
                      <p className="text-xs text-blue-600 font-semibold mb-1">User ID: {goal.user_id.substring(0, 8)}...</p>
                      <h3 className="font-semibold text-sm text-stone-900">{goal.title}</h3>
                      <p className="text-xs text-stone-500 font-medium">Weightage: {goal.weightage}%</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors">
                        <Check className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-sky-100 text-sky-700 rounded-lg hover:bg-sky-200 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Team Progress */}
          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-stone-900">Team Progress</h2>
            <div className="space-y-4">
              {[
                { name: "John Doe", progress: 65, status: "On Track" },
                { name: "Alice Smith", progress: 40, status: "At Risk" },
                { name: "Bob Johnson", progress: 90, status: "Ahead" }
              ].map((member, index) => (
                <div key={index} className="flex justify-between items-center gap-4">
                  <div className="w-32">
                    <p className="font-medium text-sm text-stone-900">{member.name}</p>
                  </div>
                  <div className="flex-1 bg-sky-100 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        member.status === 'On Track' ? 'bg-blue-600' :
                        member.status === 'Ahead' ? 'bg-emerald-600' :
                        'bg-red-600'
                      }`}
                      style={{ width: `${member.progress}%` }}
                    />
                  </div>
                  <div className="w-20 text-right">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      member.status === 'On Track' ? 'bg-blue-100 text-blue-700' :
                      member.status === 'Ahead' ? 'bg-emerald-100 text-emerald-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {member.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Insights Sidebar */}
        <div className="space-y-6">
          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                ✨
              </span>
              <h2 className="text-lg font-semibold text-stone-900">AI Assistant</h2>
            </div>
            <p className="text-sm text-stone-600 mb-4">
              "Employee completed 78% of targets. Strong performance in Sales KPI but delayed in customer retention initiatives."
            </p>
            <button className="w-full py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium text-white shadow-sm">
              Generate Feedback Suggestions
            </button>
          </div>

          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 text-stone-900">Quarterly Check-ins</h2>
            <div className="flex items-center gap-4 text-sm">
              <Clock className="w-5 h-5 text-amber-700" />
              <div>
                <p className="font-medium text-stone-900">Q3 Review Pending</p>
                <p className="text-stone-500 text-xs">Deadline: Oct 15, 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
