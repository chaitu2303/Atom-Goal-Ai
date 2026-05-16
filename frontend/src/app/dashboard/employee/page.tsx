'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, BarChart2, CheckCircle2, Clock, Plus, Target, TrendingUp } from 'lucide-react';

export default function EmployeeDashboard() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = { name: "Employee User", department: "Sales" };

  useEffect(() => {
    const fetchGoals = async () => {
      const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3Nzg5NTM4ODksInN1YiI6ImYyOTgxNTFhLTA1MzEtNGZkYi05Y2M4LTQyYWU0MDVkNWRjNiIsInJvbGUiOiJlbXBsb3llZSJ9.PBv26FPHWedl_F2JhbTTIzRK52raJAUh31ZAA3ibulI";
      try {
        const res = await fetch("http://localhost:8000/api/v1/goals/", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (Array.isArray(data)) {
          setGoals(data);
        }
      } catch (error) {
        console.error("Failed to fetch goals:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGoals();
  }, []);

  const totalWeightage = goals.reduce((sum, goal) => sum + goal.weightage, 0);
  const avgCompletion = 65; // Mock average completion

  if (loading) {
    return <div className="min-h-screen bg-sky-50 text-stone-900 p-8 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-sky-50 text-stone-900 p-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">
            Welcome back, {user.name}
          </h1>
          <p className="text-stone-600 text-sm">Department: {user.department}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium text-white shadow-sm">
          <Plus className="w-4 h-4" /> Create Goal
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { icon: <Target className="text-blue-600" />, label: "Total Goals", value: goals.length },
          { icon: <TrendingUp className="text-emerald-600" />, label: "Avg. Completion", value: `${avgCompletion}%` },
          { icon: <Clock className="text-amber-700" />, label: "Total Weightage", value: `${totalWeightage}%` },
          { icon: <Award className="text-purple-600" />, label: "Achievements", value: "0" }
        ].map((stat, index) => (
          <div key={index} className="bg-white border border-sky-200 p-6 rounded-xl shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-sky-50 rounded-lg flex items-center justify-center">
                {stat.icon}
              </div>
              <div>
                <p className="text-stone-500 text-xs uppercase font-medium">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Goals List */}
      <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">My Goals</h2>
          <div className="text-sm text-stone-600">
            Validation: {totalWeightage === 100 ? 
              <span className="text-emerald-600 font-medium">Weightage valid (100%)</span> : 
              <span className="text-red-600 font-medium">Weightage invalid ({totalWeightage}%)</span>
            }
          </div>
        </div>

        {goals.length === 0 ? (
          <div className="text-center text-stone-500 py-8">
            No goals found. Create your first goal!
          </div>
        ) : (
          <div className="space-y-4">
            {goals.map((goal, index) => (
              <motion.div 
                key={goal.id} 
                className="border border-sky-100 rounded-lg p-4 hover:border-sky-200 transition-colors bg-sky-50/50"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-stone-900">{goal.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        goal.risk === 'low' ? 'bg-emerald-100 text-emerald-700' :
                        goal.risk === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {goal.risk.toUpperCase()} Risk
                      </span>
                    </div>
                    <p className="text-stone-600 text-sm mb-2">{goal.description}</p>
                    <div className="text-xs text-stone-500 font-medium">
                      Target: {goal.target}{goal.uom} | Weightage: {goal.weightage}%
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Progress Bar */}
                    <div className="w-32 bg-sky-100 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          goal.status === 'active' ? 'bg-blue-600' :
                          goal.status === 'completed' ? 'bg-emerald-600' :
                          goal.status === 'rejected' ? 'bg-red-600' :
                          'bg-stone-400'
                        }`}
                        style={{ width: `${goal.status === 'completed' ? 100 : goal.status === 'active' ? 45 : 0}%` }}
                      />
                    </div>
                    
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      goal.status === 'active' ? 'bg-blue-100 text-blue-700' :
                      goal.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                      goal.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-stone-200 text-stone-700'
                    }`}>
                      {goal.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
