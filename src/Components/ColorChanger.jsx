import React, { useState } from "react";

function ColorChanger() {
  const [current, setCurrent] = useState({
    name: "Default",
    hex: "#10b981",
    bgGradient: "from-slate-800/30 to-slate-900/30",
  });

  const colors = [
    {
      name: "Red",
      hex: "#EF4444",
      bgGradient: "from-red-900/20 to-red-950/30",
    },
    {
      name: "Blue",
      hex: "#3B82F6",
      bgGradient: "from-blue-900/20 to-blue-950/30",
    },
    {
      name: "Green",
      hex: "#10B981",
      bgGradient: "from-emerald-900/20 to-emerald-950/30",
    },
    {
      name: "Purple",
      hex: "#8B5CF6",
      bgGradient: "from-violet-900/20 to-violet-950/30",
    },
    {
      name: "Orange",
      hex: "#F97316",
      bgGradient: "from-orange-900/20 to-orange-950/30",
    },
  ];

  const changeColor = (color) => {
    setCurrent(color);
  };

  const resetColor = () => {
    setCurrent({
      name: "Default",
      hex: "#10b981",
      bgGradient: "from-slate-800/30 to-slate-900/30",
    });
  };

  const generateRandom = () => {
    const randomHex =
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0");
    setCurrent({
      name: "Random",
      hex: randomHex,
      bgGradient: "from-slate-800/40 to-slate-900/40",
    });
  };

  return (
    <div
      className={`glass rounded-3xl p-8 relative overflow-hidden transition-all duration-700 bg-gradient-to-br ${current.bgGradient} animate-slide-up`}
      style={{ animationDelay: "0.2s" }}
    >
      <div
        className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full blur-3xl transition-all duration-700"
        style={{ backgroundColor: current.hex, opacity: 0.15 }}
      ></div>

      <div className="relative mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
          Task 3, 4 & 5
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Color Changer</h2>
        <p className="text-slate-400 text-sm">
          Pass parameters in event handlers
        </p>
      </div>

      <div className="bg-slate-900/60 backdrop-blur rounded-2xl p-6 mb-6 border border-slate-700/50">
        <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">
          Current Color
        </span>
        <div className="flex items-center gap-5 mt-3">
          <div
            className="w-16 h-16 rounded-2xl shadow-xl border border-white/10 transition-all duration-300"
            style={{
              backgroundColor: current.hex,
              boxShadow: `0 10px 30px -5px ${current.hex}50`,
            }}
          />
          <div>
            <div className="text-2xl font-bold text-white">{current.name}</div>
            <div className="text-slate-400 font-mono text-sm mt-0.5">
              {current.hex}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-3">
          Select Color
        </div>
        <div className="flex gap-3">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => changeColor(color)}
              aria-label={`Select ${color.name}`}
              className={`
                w-12 h-12 rounded-xl transition-all duration-200
                hover:scale-110 active:scale-95
                ${current.name === color.name ? "ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-110" : ""}
              `}
              style={{
                backgroundColor: color.hex,
                boxShadow: `0 4px 15px -3px ${color.hex}60`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={generateRandom}
          className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all duration-200 hover:scale-[1.02] active:scale-95"
        >
          Random Color
        </button>
        <button
          onClick={resetColor}
          className="px-6 py-3.5 rounded-xl bg-slate-700/50 hover:bg-slate-700 text-white font-bold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-95 border border-slate-600/50"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default ColorChanger;
