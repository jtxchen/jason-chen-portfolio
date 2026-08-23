import React, { useState } from 'react';
import QuantEngine from './components/QuantEngine';

export default function App() {
  const [activeTab, setActiveTab] = useState('resume'); // 'resume' | 'engine'

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col font-sans selection:bg-purple-500 selection:text-slate-950">
      {/* Top Navigation Bar with Tab Switcher */}
      <header className="border-b border-slate-800/80 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#0d1322]/80 backdrop-blur-md sticky top-0 z-50">
        <div>
          <h1 className="text-lg font-bold tracking-tight text-purple-400">Jason Chen // Portfolio</h1>
          <p className="text-xs text-slate-400">Quantitative Systems & Software Engineering</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('resume')}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'resume'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            📄 Resume & Bio
          </button>
          <button
            onClick={() => setActiveTab('engine')}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'engine'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            📊 Quant Engine
          </button>
        </div>

        <div className="hidden md:block text-xs font-mono text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
          Vaughan, ON
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-6 space-y-6">
        {activeTab === 'resume' ? (
          /* ================= RESUME VIEW ================= */
          <>
            {/* Header / Intro Card */}
            <section className="bg-[#0f172a]/60 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none"></div>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">Jason Chen</h2>
                  <p className="text-purple-400 text-sm font-medium">Vaughan, ON, Canada</p>
                </div>
                <div className="text-xs font-mono text-slate-300 bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
                  <div>📧 jasonchentc@gmail.com</div>
                  <div>🐙 github.com/jtxchen</div>
                  <div>💼 linkedin.com/in/jason-tx-chen/</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/60 text-xs text-slate-300">
                <span className="bg-purple-500/10 text-purple-300 px-3 py-1 rounded-lg border border-purple-500/20 font-medium">
                  CFA Level II Candidate (CFA Level I Passed)
                </span>
                <span className="bg-slate-900 px-3 py-1 rounded-lg border border-slate-800 text-slate-300">
                  Languages: English (Fluent), Chinese (Fluent)
                </span>
              </div>
            </section>

            {/* Core Skills & Competencies */}
            <section className="bg-[#0f172a]/40 border border-slate-800/80 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <span className="text-purple-400">///</span> Core Technical Skills & Competencies
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 space-y-2">
                  <h3 className="font-semibold text-purple-300">Quantitative & Statistical</h3>
                  <p className="text-slate-300 leading-relaxed">
                    Fixed Income Analytics, Duration & Convexity, Portfolio Risk Management, Derivatives Pricing, Financial Statement Analysis, Monte Carlo Simulations, Asset Valuation, Stochastic Modeling, Combinatorics, Time Series Analysis, VaR, Expected Shortfall.
                  </p>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 space-y-2">
                  <h3 className="font-semibold text-purple-300">Engineering & Tech Stack</h3>
                  <p className="text-slate-300 leading-relaxed">
                    Python, SQL, Java, C++, JavaScript, TypeScript, PyTorch, Pandas, NumPy, SciPy, React, Node.js, Express.js, Android SDK, PostgreSQL, MySQL, Docker, Linux/Unix Environments, Git/CI-CD.
                  </p>
                </div>
              </div>
            </section>

            {/* Professional Experience Section */}
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <span className="text-purple-400">///</span> Professional Experience
              </h2>
              
              <div className="space-y-4">
                {/* Pong Game Studios */}
                <div className="bg-[#0f172a]/40 border border-slate-800/80 rounded-2xl p-6 transition-all hover:border-purple-500/30">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-white">Mathematician & Quantitative Analyst</h3>
                      <p className="text-xs text-purple-400 font-medium">Pong Game Studios</p>
                    </div>
                    <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
                      September 2024 – January 2026
                    </span>
                  </div>
                  <ul className="mt-3 text-xs text-slate-300 space-y-2 list-disc list-inside">
                    <li>Developed, backtested, and optimized mathematical models, pay tables, and game mechanics for slot and casino games using custom Python scripts and C++.</li>
                    <li>Built complex Monte Carlo simulation frameworks to model game volatility, return-to-player (RTP) metrics, hit frequencies, and distribution tails across millions of iterations.</li>
                    <li>Leveraged SQL to query, clean, and analyze high-volume transactional game data, verifying statistical properties against real-world player behavioral datasets.</li>
                    <li>Collaborated with product, graphics, and engineering teams to translate mathematical designs into production-ready software specifications.</li>
                  </ul>
                </div>

                {/* Havas CX */}
                <div className="bg-[#0f172a]/40 border border-slate-800/80 rounded-2xl p-6 transition-all hover:border-purple-500/30">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-white">Full Stack Developer (Co-op)</h3>
                      <p className="text-xs text-purple-400 font-medium">Havas CX</p>
                    </div>
                    <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
                      May 2023 – December 2023
                    </span>
                  </div>
                  <ul className="mt-3 text-xs text-slate-300 space-y-2 list-disc list-inside">
                    <li>Engineered and maintained scalable web applications using TypeScript, JavaScript, Node.js, and modern frontend frameworks.</li>
                    <li>Designed, documented, and integrated robust RESTful APIs to connect client interfaces with backend microservices and databases.</li>
                    <li>Executed end-to-end database schema designs and query optimizations across SQL and NoSQL database systems.</li>
                  </ul>
                </div>

                {/* TD UGO */}
                <div className="bg-[#0f172a]/40 border border-slate-800/80 rounded-2xl p-6 transition-all hover:border-purple-500/30">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-white">Full Stack Developer (Co-op)</h3>
                      <p className="text-xs text-purple-400 font-medium">TD UGO</p>
                    </div>
                    <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
                      September 2022 – December 2022
                    </span>
                  </div>
                  <ul className="mt-3 text-xs text-slate-300 space-y-2 list-disc list-inside">
                    <li>Developed secure, consumer-facing web features and modular backend services within a high-compliance enterprise financial services environment.</li>
                    <li>Optimized data fetching protocols and API endpoints to reduce load times and improve front-to-back communication latency.</li>
                  </ul>
                </div>

                {/* Clearbridge Mobile */}
                <div className="bg-[#0f172a]/40 border border-slate-800/80 rounded-2xl p-6 transition-all hover:border-purple-500/30">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-white">Android Developer (Co-op)</h3>
                      <p className="text-xs text-purple-400 font-medium">Clearbridge Mobile</p>
                    </div>
                    <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
                      May 2021 – December 2021
                    </span>
                  </div>
                  <ul className="mt-3 text-xs text-slate-300 space-y-2 list-disc list-inside">
                    <li>Built mobile applications natively using Android SDK, Java, and Kotlin following clean architecture and MVVM design patterns.</li>
                    <li>Connected mobile frontends to RESTful backend services using asynchronous network requests, handling JSON parsing and error management.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Education & Leadership */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#0f172a]/40 border border-slate-800/80 rounded-2xl p-5 space-y-2">
                <h3 className="font-semibold text-white text-sm flex items-center gap-2">
                  <span className="text-purple-400">///</span> Education
                </h3>
                <h4 className="font-semibold text-purple-300 text-xs">University of Waterloo</h4>
                <p className="text-xs text-slate-300">Bachelor of Mathematics (Honours) in Statistics, Co-op</p>
                <p className="text-xs text-slate-400 font-mono">Graduated April 2024 (Distinction: Co-op Designation)</p>
              </div>

              <div className="bg-[#0f172a]/40 border border-slate-800/80 rounded-2xl p-5 space-y-2">
                <h3 className="font-semibold text-white text-sm flex items-center gap-2">
                  <span className="text-purple-400">///</span> Leadership
                </h3>
                <h4 className="font-semibold text-purple-300 text-xs">Royal Canadian Air Cadets</h4>
                <p className="text-xs text-slate-300 font-medium">Senior Training Coordinator & Team Lead</p>
                <p className="text-xs text-slate-400">Directed operations and training execution for a unit of 50+ personnel.</p>
              </div>
            </section>
          </>
        ) : (
          /* ================= QUANT ENGINE TAB ================= */
          <div className="space-y-4">
            <div className="bg-purple-950/20 border border-purple-800/30 rounded-xl p-4 text-xs text-purple-300 flex justify-between items-center">
              <span>
                💡 Running live against the FastAPI backend at <code className="bg-purple-950/60 px-1.5 py-0.5 rounded font-mono border border-purple-800/40">http://127.0.0.1:8000</code>
              </span>
            </div>
            <QuantEngine />
          </div>
        )}
      </main>
    </div>
  );
}