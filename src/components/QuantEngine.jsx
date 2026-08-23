import React, { useState, useMemo } from 'react';

export default function QuantEngine() {
  const [activeSubTab, setActiveSubTab] = useState('mpo');
  const [selectedTickers, setSelectedTickers] = useState(['AAPL', 'MSFT', 'GOOGL', 'NVDA', 'SPY']);
  const [riskFreeRate, setRiskFreeRate] = useState(0.045);
  const [allowShort, setAllowShort] = useState(false);
  const [mcSimulations, setMcSimulations] = useState(10000);
  const [mcHorizonDays, setMcHorizonDays] = useState(252);
  const [confidenceLevel, setConfidenceLevel] = useState(0.95);
  const [isCalculating, setIsCalculating] = useState(false);

  // Sample State Data
  const [optimizationResult] = useState({
    expectedReturn: 0.184,
    volatility: 0.142,
    sharpeRatio: 0.979,
    weights: [
      { ticker: 'AAPL', weight: 0.25 },
      { ticker: 'MSFT', weight: 0.20 },
      { ticker: 'GOOGL', weight: 0.15 },
      { ticker: 'NVDA', weight: 0.30 },
      { ticker: 'SPY', weight: 0.10 },
    ],
  });

  const [varResult] = useState({
    parametricVaR95: -0.0215,
    historicalVaR95: -0.0238,
    expectedShortfall95: -0.0342,
    skewness: -0.32,
    kurtosis: 4.12,
  });

  const [backtestResult] = useState({
    cumulativeReturnPortfolio: 0.428,
    cumulativeReturnBenchmark: 0.214,
    maxDrawdown: -0.112,
    sortinoRatio: 1.48,
    alpha: 0.062,
    beta: 0.89,
  });

  // Generate dynamic stochastic paths for the SVG chart
  const simulatedPaths = useMemo(() => {
    const paths = [];
    const steps = 30;
    const pathCount = 12;

    for (let p = 0; p < pathCount; p++) {
      let currentVal = 100;
      const points = [`0,${100}`];
      for (let i = 1; i <= steps; i++) {
        const x = (i / steps) * 500;
        const randomWalk = (Math.random() - 0.47) * 6;
        currentVal = Math.max(20, currentVal + randomWalk);
        const y = 150 - (currentVal / 180) * 120;
        points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      paths.push(points.join(' '));
    }
    return paths;
  }, [mcSimulations, mcHorizonDays]);

  const handleRunCalculation = () => {
    setIsCalculating(true);
    setTimeout(() => {
      setIsCalculating(false);
    }, 500);
  };

  const toggleTicker = (ticker) => {
    if (selectedTickers.includes(ticker)) {
      if (selectedTickers.length > 2) {
        setSelectedTickers(selectedTickers.filter((t) => t !== ticker));
      }
    } else {
      setSelectedTickers([...selectedTickers, ticker]);
    }
  };

  return (
    <div className="bg-[#0f172a]/80 border border-slate-800 rounded-2xl p-6 space-y-6 text-slate-100 font-sans shadow-2xl">
      {/* Engine Header & Sub-Navigation */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800/80 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-purple-400 font-mono font-bold">///</span>
            <h2 className="text-xl font-bold text-white tracking-tight">QuantEngine Terminal</h2>
            <span className="bg-purple-500/10 text-purple-300 text-[10px] font-mono px-2 py-0.5 rounded border border-purple-500/20">
              v2.4-FASTAPI
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Portfolio Optimization, Monte Carlo Risk Simulation & Out-of-Sample Backtesting
          </p>
        </div>

        {/* Engine Module Tabs */}
        <div className="flex flex-wrap gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800/80 text-xs font-mono">
          <button
            onClick={() => setActiveSubTab('mpo')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'mpo'
                ? 'bg-purple-600 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Mean-Variance
          </button>
          <button
            onClick={() => setActiveSubTab('monte-carlo')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'monte-carlo'
                ? 'bg-purple-600 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Monte Carlo
          </button>
          <button
            onClick={() => setActiveSubTab('var')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'var'
                ? 'bg-purple-600 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Tail Risk / VaR
          </button>
          <button
            onClick={() => setActiveSubTab('backtest')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'backtest'
                ? 'bg-purple-600 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Backtest & Signals
          </button>
        </div>
      </div>

      {/* Control Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-800/80 text-xs">
        <div className="space-y-2">
          <label className="text-slate-400 font-mono flex justify-between">
            <span>Asset Universe</span>
            <span className="text-purple-400">{selectedTickers.length} Selected</span>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'TSLA', 'SPY', 'QQQ', 'TLT', 'GLD'].map((ticker) => {
              const active = selectedTickers.includes(ticker);
              return (
                <button
                  key={ticker}
                  onClick={() => toggleTicker(ticker)}
                  className={`px-2.5 py-1 rounded font-mono text-[11px] transition-all border ${
                    active
                      ? 'bg-purple-950/80 border-purple-500 text-purple-200'
                      : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {ticker}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 border-t lg:border-t-0 lg:border-l border-slate-800/80 pt-3 lg:pt-0 lg:pl-4">
          <label className="text-slate-400 font-mono">Engine Parameters</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-slate-500 block">Risk-Free Rate (Rf)</span>
              <input
                type="number"
                step="0.005"
                value={riskFreeRate}
                onChange={(e) => setRiskFreeRate(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-200 font-mono mt-1"
              />
            </div>
            <div>
              <span className="text-slate-500 block">VaR Confidence</span>
              <select
                value={confidenceLevel}
                onChange={(e) => setConfidenceLevel(parseFloat(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-200 font-mono mt-1"
              >
                <option value={0.90}>90% Confidence</option>
                <option value={0.95}>95% Confidence</option>
                <option value={0.99}>99% Confidence</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-end border-t lg:border-t-0 lg:border-l border-slate-800/80 pt-3 lg:pt-0 lg:pl-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Short-Selling Constraints</span>
            <button
              onClick={() => setAllowShort(!allowShort)}
              className={`px-2 py-0.5 rounded font-mono text-[10px] border ${
                allowShort
                  ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500'
                  : 'bg-slate-950 text-slate-400 border-slate-800'
              }`}
            >
              {allowShort ? 'Allowed (wi in R)' : 'Long-Only (wi >= 0)'}
            </button>
          </div>
          <button
            onClick={handleRunCalculation}
            disabled={isCalculating}
            className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg transition-all shadow-md shadow-purple-600/20 font-mono flex justify-center items-center gap-2"
          >
            {isCalculating ? <span>Running Solver...</span> : <span>▶ Compute Optimization</span>}
          </button>
        </div>
      </div>

      {/* MODULE 1: MEAN-VARIANCE OPTIMIZATION */}
      {activeSubTab === 'mpo' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
              <span className="text-xs text-slate-400 font-mono">Expected Annual Return</span>
              <p className="text-2xl font-bold text-emerald-400 font-mono mt-1">
                {(optimizationResult.expectedReturn * 100).toFixed(2)}%
              </p>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
              <span className="text-xs text-slate-400 font-mono">Annualized Volatility (σ)</span>
              <p className="text-2xl font-bold text-purple-400 font-mono mt-1">
                {(optimizationResult.volatility * 100).toFixed(2)}%
              </p>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
              <span className="text-xs text-slate-400 font-mono">Optimal Sharpe Ratio</span>
              <p className="text-2xl font-bold text-amber-400 font-mono mt-1">
                {optimizationResult.sharpeRatio.toFixed(3)}
              </p>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-3">
            <h3 className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider">
              Optimal Portfolio Weights (w*)
            </h3>
            <div className="space-y-2">
              {optimizationResult.weights.map((item) => (
                <div key={item.ticker} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-200">{item.ticker}</span>
                    <span className="text-purple-300">{(item.weight * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div
                      className="bg-purple-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${item.weight * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODULE 2: MONTE CARLO SIMULATION */}
      {activeSubTab === 'monte-carlo' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-3 text-xs">
              <h3 className="font-mono text-purple-300 font-semibold">Simulation Config</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Iterations (Paths):</span>
                  <input
                    type="number"
                    step="1000"
                    value={mcSimulations}
                    onChange={(e) => setMcSimulations(parseInt(e.target.value) || 1000)}
                    className="bg-slate-950 border border-slate-800 rounded px-2 py-0.5 font-mono text-right w-24 text-slate-200"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Time Horizon (Days):</span>
                  <input
                    type="number"
                    value={mcHorizonDays}
                    onChange={(e) => setMcHorizonDays(parseInt(e.target.value) || 30)}
                    className="bg-slate-950 border border-slate-800 rounded px-2 py-0.5 font-mono text-right w-24 text-slate-200"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-2 text-xs font-mono">
              <h3 className="text-purple-300 font-semibold">Geometric Brownian Motion Parameters</h3>
              <div className="flex justify-between text-slate-300 border-b border-slate-800/60 py-1">
                <span>Annual Drift (μ):</span>
                <span className="text-emerald-400">+12.4%</span>
              </div>
              <div className="flex justify-between text-slate-300 border-b border-slate-800/60 py-1">
                <span>Annual Volatility (σ):</span>
                <span className="text-amber-400">18.2%</span>
              </div>
              <div className="flex justify-between text-slate-300 py-1">
                <span>95% Path Boundary:</span>
                <span className="text-purple-400">[$84.20, $142.10]</span>
              </div>
            </div>
          </div>

          {/* Interactive Dynamic SVG Trajectory Chart */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-3">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-slate-300 font-semibold">Stochastic Path Projection (GBM Model)</span>
              <span className="text-purple-400">{mcSimulations.toLocaleString()} Iterations</span>
            </div>
            <div className="h-48 w-full bg-slate-950/90 rounded-lg border border-slate-800/90 p-2 relative overflow-hidden flex items-center justify-center">
              <svg viewBox="0 0 500 150" className="w-full h-full preserve-3d" preserveAspectRatio="none">
                {simulatedPaths.map((path, idx) => (
                  <polyline
                    key={idx}
                    fill="none"
                    stroke={idx === 0 ? '#a855f7' : '#818cf8'}
                    strokeWidth={idx === 0 ? '2' : '1'}
                    strokeOpacity={idx === 0 ? '0.9' : '0.25'}
                    points={path}
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 3: TAIL RISK & VALUE AT RISK */}
      {activeSubTab === 'var' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
              <span className="text-slate-400">Parametric VaR ({(confidenceLevel * 100).toFixed(0)}%)</span>
              <p className="text-xl font-bold text-rose-400 mt-1">
                {(varResult.parametricVaR95 * 100).toFixed(2)}%
              </p>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
              <span className="text-slate-400">Historical VaR ({(confidenceLevel * 100).toFixed(0)}%)</span>
              <p className="text-xl font-bold text-rose-400 mt-1">
                {(varResult.historicalVaR95 * 100).toFixed(2)}%
              </p>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
              <span className="text-slate-400">Expected Shortfall (CVaR)</span>
              <p className="text-xl font-bold text-rose-500 mt-1">
                {(varResult.expectedShortfall95 * 100).toFixed(2)}%
              </p>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-3 text-xs font-mono">
            <div className="flex justify-between text-slate-300">
              <span>Return Skewness: <strong className="text-purple-300">{varResult.skewness}</strong></span>
              <span>Kurtosis (Fat Tails): <strong className="text-amber-300">{varResult.kurtosis}</strong></span>
            </div>
            <div className="h-28 bg-slate-950 rounded-lg border border-slate-800 p-2 flex items-end justify-between gap-1 overflow-hidden">
              {[8, 14, 25, 45, 80, 140, 210, 180, 110, 60, 30, 15, 8].map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t transition-all ${
                    i < 3 ? 'bg-rose-500/80 border-t border-rose-400' : 'bg-purple-600/50'
                  }`}
                  style={{ height: `${(h / 210) * 100}%` }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODULE 4: OUT-OF-SAMPLE BACKTESTING */}
      {activeSubTab === 'backtest' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
              <span className="text-slate-400 block">Portfolio Return</span>
              <span className="text-lg font-bold text-emerald-400">
                +{(backtestResult.cumulativeReturnPortfolio * 100).toFixed(1)}%
              </span>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
              <span className="text-slate-400 block">Benchmark (SPY)</span>
              <span className="text-lg font-bold text-slate-300">
                +{(backtestResult.cumulativeReturnBenchmark * 100).toFixed(1)}%
              </span>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
              <span className="text-slate-400 block">Max Drawdown</span>
              <span className="text-lg font-bold text-rose-400">
                {(backtestResult.maxDrawdown * 100).toFixed(1)}%
              </span>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
              <span className="text-slate-400 block">Sortino Ratio</span>
              <span className="text-lg font-bold text-amber-400">
                {backtestResult.sortinoRatio}
              </span>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex justify-between font-mono text-slate-300">
              <span>Factor Exposure Model: CAPM Alpha / Beta</span>
              <span className="text-purple-300">
                Jensen's Alpha = {(backtestResult.alpha * 100).toFixed(1)}% | Beta = {backtestResult.beta}
              </span>
            </div>
            <div className="h-32 bg-slate-950 rounded-lg border border-slate-800 p-2 flex items-center justify-center">
              <svg viewBox="0 0 500 100" className="w-full h-full" preserveAspectRatio="none">
                <polyline
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                  points="0,80 50,75 100,60 150,65 200,40 250,45 300,30 350,35 400,20 450,15 500,10"
                />
                <polyline
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="1.5"
                  strokeDasharray="4"
                  points="0,85 50,82 100,75 150,78 200,60 250,62 300,50 350,52 400,45 450,42 500,38"
                />
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}