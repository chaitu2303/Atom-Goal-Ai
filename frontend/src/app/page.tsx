'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="bg-sky-50 text-stone-900 font-sans overflow-x-hidden min-h-screen relative">
      {/* Link for Material Symbols */}
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />

      {/* Floating Background Shapes */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-60 z-0"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-40 right-10 w-40 h-40 bg-sky-200 rounded-full blur-3xl opacity-50 z-0"
        animate={{
          y: [0, 30, 0],
          scale: [1, 0.9, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 flex justify-between items-center w-full px-6 h-16 bg-white/70 backdrop-blur-md border-b border-sky-200 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-blue-600 font-headline-md text-headline-md" style={{ fontVariationSettings: "'FILL' 1" }}>bubble_chart</span>
          <span className="font-headline-md text-headline-md font-bold tracking-tight text-stone-900">AtomGoal AI</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-sky-200 border border-sky-300 flex items-center justify-center overflow-hidden">
          <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIJzfDYElujE5kiXIzMiFWpRnnblfwViWNmwz5t3fDvlLTVFYC-rWmAo09uGkDUrJi5IU1hePgGJCUVVrYRyIkuDktxxy-FzAH0HwZD_AauHH3u7xc0XE5F4WOIgwT31gA4dJOpQtj1c12cQra93NRK1JhbTnWkqkcvV5QK78N8O3P0nYT5gG_hkFRoj1JHi8CFiHZBhBvhjTyVLEN-nC_1bHifTdyEf9h9SirL5F2PUGi79U-hqsfMFBPDsH9Hmk8kALySlk08OX8"/>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative px-6 pt-16 pb-10 flex flex-col items-center text-center overflow-hidden">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[140%] h-[400px] bg-blue-100/50 blur-[100px] rounded-full opacity-50"></div>
          
          <motion.div 
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-sky-200 mb-4 shadow-sm"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            <span className="font-label-caps text-xs text-blue-600 font-semibold">V0.8.2-AI PRE-RELEASE</span>
          </motion.div>
          
          <motion.h1 
            className="text-4xl font-bold text-stone-900 max-w-[320px] mx-auto leading-tight mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Precision Goals. <br/>
            <span className="text-blue-600 italic">Powered by AI.</span>
          </motion.h1>
          
          <motion.p 
            className="text-stone-600 max-w-[300px] mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            The high-performance architecture for enterprise teams who refuse to compromise on speed or accuracy.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <Link href="/dashboard/employee">
              <button className="bg-stone-900 text-white px-10 py-4 rounded-lg font-bold hover:bg-stone-800 transition-colors shadow-lg shadow-stone-900/20 hover:scale-105 transform duration-200">
                INITIATE PROTOCOL
              </button>
            </Link>
          </motion.div>
        </section>

        {/* AI Productivity Showcase */}
        <section className="px-6 py-10">
          <motion.div 
            className="relative bg-white border border-sky-200 rounded-xl p-6 shadow-sm overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <div className="absolute top-0 right-0 p-4">
              <span className="material-symbols-outlined text-blue-600/40">auto_awesome</span>
            </div>
            <h3 className="text-xs font-bold text-blue-600 mb-4 tracking-wider">AI GOAL OPTIMIZATION</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-sky-50 border border-sky-100">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-stone-900">Latency Reduction</span>
                  <span className="text-xs text-stone-500 font-medium">ACTIVE SCANNING...</span>
                </div>
                <span className="text-amber-700 font-bold">+24%</span>
              </div>
              <div className="relative w-full h-2 rounded-full bg-sky-100 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-sky-400 w-3/4"></div>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                <div className="shrink-0 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200">
                  <span className="text-xs font-medium text-blue-600">STRATEGIC ALIGNMENT</span>
                </div>
                <div className="shrink-0 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-100">
                  <span className="text-xs font-medium text-stone-600">KPI MAPPING</span>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-sky-100 flex items-center justify-between">
              <div className="flex -space-x-2">
                <img alt="User" className="w-6 h-6 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBN_lJZcZy8yVg0HCWi3aJy3fyobcpPJqlfhJ_saaIn21J18XX1LnMMVD-iOaOvdVjQL488gZCFmYsYTSJAVyhvKSY2MQm2CA_se_9V1lLyN8v_t3Kgpaxuq0eFK-lFPkrJuwuXlzoFgkgIf-SI3MrvPEfPZBXpQcDoRor6NkwcIkIQuWmDkucNfgFmbq4QNI3_1YpxZJJ1Fwp12kwpgksPXtpfoUepvCD4gvbEeJtDYv19OAnxcvW4hrzQ9gCQYXWLyjL9pfmdDK3Z"/>
                <img alt="User" className="w-6 h-6 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-zd5BMiMCbY_Dsb2b_LyBY0cpm8OiayJK48xNXBvVoNh8nuCQyLZvFgdSNFlb1JFJsSpbW6v3GHFlzIBcIORQ3ERi6CEIB-Q4zooZR-PIQVceIwuKuxFcZmr75hejNWpPvULKy4hNkm_EtwHx8rVPciJqGS0Wz3XIUvYnVVJDXsX6D_6qFLVR6vwNUZ-BA_PH9l7-ZWDIZ6WZxS1qn1NXHQJ1hdscNz0EmNQ13JIkrwHPitlWaylTk6G6GzPLnl2TvNzhB_IU7hmj"/>
                <div className="w-6 h-6 rounded-full bg-sky-100 border-2 border-white flex items-center justify-center">
                  <span className="text-[8px] font-bold text-stone-600">+8</span>
                </div>
              </div>
              <span className="text-xs text-stone-500 italic">Syncing across nodes...</span>
            </div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section className="px-6 py-10 space-y-6">
          <h2 className="text-2xl font-bold text-stone-900 text-center">Core Architecture</h2>
          <div className="grid grid-cols-1 gap-6">
            {/* SMART Alignment */}
            <div className="bg-white border border-sky-200 rounded-xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                <span className="material-symbols-outlined">track_changes</span>
              </div>
              <h4 className="text-lg font-bold text-stone-900">SMART Alignment</h4>
              <p className="text-sm text-stone-600">Neural mapping that connects individual tasks to global enterprise objectives automatically.</p>
            </div>
            {/* Real-time Analytics */}
            <div className="bg-white border border-sky-200 rounded-xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
                <span className="material-symbols-outlined">insights</span>
              </div>
              <h4 className="text-lg font-bold text-stone-900">Real-time Analytics</h4>
              <p className="text-sm text-stone-600">Sub-millisecond data processing for performance metrics that actually drive decisions.</p>
            </div>
            {/* Team Synergy */}
            <div className="bg-white border border-sky-200 rounded-xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-stone-50 border border-stone-200 flex items-center justify-center text-stone-600">
                <span className="material-symbols-outlined">groups</span>
              </div>
              <h4 className="text-lg font-bold text-stone-900">Team Synergy</h4>
              <p className="text-sm text-stone-600">Collaborative environments designed for asynchronous high-performance teams.</p>
            </div>
          </div>
        </section>

        {/* Analytics Preview */}
        <section className="px-6 py-10 overflow-hidden">
          <div className="bg-white border border-sky-200 rounded-2xl p-6 relative shadow-sm">
            <div className="flex justify-between items-start mb-10">
              <div>
                <h3 className="text-xl font-bold text-stone-900">Performance Trend</h3>
                <p className="text-sm text-stone-500">Enterprise wide efficiency index</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
                98.4%
              </div>
            </div>
            {/* Simplified Glowing Chart */}
            <div className="relative h-40 w-full flex items-end justify-between px-2">
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-sky-100"></div>
              <div className="w-[12%] bg-gradient-to-t from-blue-50 to-blue-200 rounded-t h-1/2"></div>
              <div className="w-[12%] bg-gradient-to-t from-blue-50 to-blue-300 rounded-t h-2/3"></div>
              <div className="w-[12%] bg-gradient-to-t from-blue-50 to-blue-200 rounded-t h-2/5"></div>
              <div className="w-[12%] bg-gradient-to-t from-blue-50 to-blue-400 rounded-t h-4/5"></div>
              <div className="w-[12%] bg-gradient-to-t from-blue-50 to-blue-200 rounded-t h-1/2"></div>
              <div className="w-[12%] bg-gradient-to-t from-blue-50 to-blue-500 rounded-t h-[95%]"></div>
              {/* The Glowing Line Overlay */}
              <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                <path className="drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]" d="M 0 80 Q 50 100, 100 60 T 200 40 T 300 10" fill="none" stroke="url(#line-grad)" strokeWidth="2"></path>
                <defs>
                  <linearGradient id="line-grad" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#2563eb"></stop>
                    <stop offset="100%" stopColor="#38bdf8"></stop>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="flex justify-between mt-4">
              <span className="text-xs font-medium text-stone-500">MON</span>
              <span className="text-xs font-medium text-stone-500">WED</span>
              <span className="text-xs font-medium text-stone-500">FRI</span>
              <span className="text-xs font-medium text-stone-500">SUN</span>
            </div>
          </div>
        </section>

        {/* Enterprise CTA */}
        <section className="mx-6 mb-16 py-16 px-10 rounded-2xl bg-white border border-sky-200 relative overflow-hidden text-center shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 via-transparent to-transparent"></div>
          <h2 className="text-3xl font-bold text-stone-900 mb-4 relative z-10">Scale Precision.</h2>
          <p className="text-stone-600 mb-10 relative z-10">Join 500+ global enterprises building the future of goal-oriented productivity.</p>
          <div className="flex flex-col gap-4 relative z-10">
            <button className="w-full py-4 rounded-lg bg-stone-900 text-white font-bold hover:bg-stone-800 transition-colors shadow-lg shadow-stone-900/20">
              REQUEST ENTERPRISE ACCESS
            </button>
            <button className="w-full py-4 rounded-lg bg-white border border-stone-200 text-stone-900 font-bold hover:bg-stone-50 transition-colors">
              VIEW API DOCS
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-16 px-6 flex flex-col md:flex-row justify-between items-center gap-6 bg-white border-t border-sky-100">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-600 font-headline-md text-headline-md">bubble_chart</span>
            <span className="font-headline-md text-headline-md text-stone-900 font-bold">AtomGoal AI</span>
          </div>
          <p className="text-sm text-stone-500 text-center md:text-left max-w-[240px]">
            © 2024 AtomGoal AI. Precision Performance Architecture.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-10 gap-y-4 text-center md:text-left">
          <a className="text-xs font-medium text-stone-600 hover:text-blue-600 transition-colors" href="#">Privacy</a>
          <a className="text-xs font-medium text-stone-600 hover:text-blue-600 transition-colors" href="#">Security</a>
          <a className="text-xs font-medium text-stone-600 hover:text-blue-600 transition-colors" href="#">API Docs</a>
          <a className="text-xs font-medium text-stone-600 hover:text-blue-600 transition-colors" href="#">Changelog</a>
        </div>
      </footer>
    </div>
  );
}
