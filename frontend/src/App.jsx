import { useState, useEffect } from 'react'
import './App.css'
import logo from './assets/logo.png'
import { Pomodoro } from './components/Pomodoro'
import { Checklist } from './components/Checklist'
import { Noteboard } from './components/noteboard'
import { Ambientmixer } from './components/ambientmixer'
import { Vintagephone } from './components/vintagephone'
import { SiGithub } from '@icons-pack/react-simple-icons';


function LiveClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <div className="text-sm sm:text-lg font-mono font-bold tracking-wider text-slate-100 shrink-0">
      {formattedTime}
    </div>
  );
}

function Navbar() {
  return (
    <nav className="flex bg-[#090e1a] justify-between text-white min-h-14 py-2 items-center px-3 sm:px-6 border-b border-slate-800/60">
      <div className="flex gap-2 sm:gap-2.5 items-center min-w-0">
        <img src={logo} alt="Logo" className="h-9 w-9 sm:h-12 sm:w-12 shrink-0 object-contain" />
        <div className="flex flex-col min-w-0">
          <span className="text-cyan-400 text-lg sm:text-2xl font-mono font-bold tracking-wider truncate">
            Study Bunker
          </span>
          <span className="text-slate-400 text-[11px] sm:text-sm font-mono font-bold tracking-wider truncate">
            Solo Mode • Local Session
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
        <a
          href="https://github.com/Snehilraj1"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Repository"
          title="View Source on GitHub"
          className="p-1.5 sm:p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
        >
          <SiGithub size={20} />
        </a>
        <LiveClock />
      </div>
    </nav>
  );
}

function Main() {
  return (
    <main className="flex-1 lg:min-h-0 p-3 sm:p-4 grid grid-cols-1 lg:grid-cols-[1fr_1fr_340px] lg:grid-rows-[1fr_1.15fr] gap-4">
      
      {/* 1. Ambient Mixer (Top-Left) */}
      <section className="bg-[#0d1322] border border-slate-800/90 rounded-2xl p-4 min-w-0">
        <Ambientmixer />
      </section>

      {/* 2. Pomodoro Timer (Top-Center) */}
      <section className="bg-[#0d1322] border border-slate-800/90 rounded-2xl p-4 min-w-0">
        <Pomodoro />
      </section>

      {/* 3. Vintage Phone (Right Column on Desktop, Stacked Card on Mobile/Tablet) */}
      <aside className="lg:row-span-2 bg-slate-900 border-2 border-slate-700/80 rounded-[28px] p-4 min-w-0">
        <Vintagephone />
      </aside>

      {/* 4. Task Checklist + Sticky Board (Bottom-Left, spans 2 columns on Desktop) */}
      <section className="lg:col-span-2 bg-[#0d1322] border border-slate-800/90 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4 lg:min-h-0 min-w-0">
        <div className="bunker-scroll border-b md:border-b-0 md:border-r border-slate-800/80 pb-4 md:pb-0 md:pr-4 lg:min-h-0 min-w-0">
          <Checklist />
        </div>
        <div className="bunker-scroll lg:min-h-0 min-h-60 min-w-0">
          <Noteboard />
        </div>
      </section>
    </main>
    
  )
}

function App() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-[#070b14]">
      <Navbar />
      <Main />
    </div>
  )
}

export default App