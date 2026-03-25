import React, { useState, useRef } from "react";

function ClickTracker() {
  const [count, setCount] = useState(0);
  const [lastAction, setLastAction] = useState("None");
  const countRef = useRef(null);

  // Button Data Configuration
  const buttons = [
    {
      id: "like",
      label: "Like",

      style: "bg-gradient-to-br from-rose-500 to-pink-600 shadow-rose-500/30",
    },
    {
      id: "share",
      label: "Share",

      style: "bg-gradient-to-br from-blue-500 to-indigo-600 shadow-blue-500/30",
    },
    {
      id: "subscribe",
      label: "Subscribe",

      style:
        "bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-500/30",
    },
  ];

  // Event Handler
  const handleClick = (label) => {
    setCount((prev) => prev + 1);
    setLastAction(label);

    // Trigger Animation
    if (countRef.current) {
      countRef.current.classList.remove("animate-pop");
      void countRef.current.offsetWidth; // Force reflow
      countRef.current.classList.add("animate-pop");
    }
  };

  return (
    <div className="glass rounded-3xl p-8 relative overflow-hidden animate-slide-up">
      {/* Decorative Element */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl"></div>

      {/* Header */}
      <div className="relative mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          Task 1 & 2
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Click Tracker</h2>
        <p className="text-slate-400 text-sm">
          Multiple buttons updating same state
        </p>
      </div>

      {/* Counter Display Card */}
      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl p-6 mb-6 border border-slate-700/50 glow-green">
        <div className="flex justify-between items-center mb-2">
          <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">
            Total Clicks
          </span>
          <span className="text-xs bg-slate-700/50 px-3 py-1 rounded-full text-slate-300">
            Last: {lastAction}
          </span>
        </div>

        {/* Animated Number */}
        <div
          ref={countRef}
          className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300"
        >
          {count}
        </div>

        {/* Progress Bar */}
        <div className="mt-4 pt-4 border-t border-slate-700/50">
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span>Progress to 50</span>
            <span className="text-emerald-400 font-semibold">
              {Math.min(count, 50)}/50
            </span>
          </div>
          <div className="h-2.5 bg-slate-700/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${Math.min(count * 2, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Action Buttons Grid */}
      <div className="grid grid-cols-3 gap-3">
        {buttons.map((btn) => (
          <button
            key={btn.id}
            onClick={() => handleClick(btn.label)}
            className={`
              group relative overflow-hidden
              py-5 rounded-2xl ${btn.style}
              text-white font-bold text-sm
              shadow-lg hover:scale-[1.03] active:scale-95
              transition-all duration-200
            `}
          >
            <span className="block text-2xl mb-1 group-hover:scale-110 transition-transform">
              {btn.icon}
            </span>
            <span className="block">{btn.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default ClickTracker;
