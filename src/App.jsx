import React from "react";
import ClickTracker from "./Components/ClickTracker";
import ColorChanger from "./Components/ColorChanger";

function App() {
  return (
    <div className="min-h-screen py-16 px-4 relative overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header Section */}
        <header className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border border-slate-700/50 text-slate-300 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            React Assignment #6
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-5 tracking-tight">
            Event Handling
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Learn how React handles user interactions through
            <span className="text-emerald-400 font-medium"> onClick</span>,
            <span className="text-cyan-400 font-medium"> useState</span>, and
            <span className="text-violet-400 font-medium">
              {" "}
              event parameters
            </span>
          </p>
        </header>

        {/* Components Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          <ClickTracker />
          <ColorChanger />
        </div>

        {/* Tech Stack Footer */}
        <footer
          className="mt-16 text-center animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="inline-flex items-center gap-6 px-8 py-4 rounded-2xl glass border border-slate-700/50">
            <div className="text-center">
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                State
              </div>
              <div className="text-white font-semibold">useState</div>
            </div>
            <div className="w-px h-8 bg-slate-700"></div>
            <div className="text-center">
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                Event
              </div>
              <div className="text-white font-semibold">onClick</div>
            </div>
            <div className="w-px h-8 bg-slate-700"></div>
            <div className="text-center">
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                Style
              </div>
              <div className="text-white font-semibold">Tailwind</div>
            </div>
          </div>

          <p className="mt-8 text-slate-600 text-sm">
            Built with React 18 + Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
