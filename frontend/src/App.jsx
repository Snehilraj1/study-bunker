import { useState, useEffect } from 'react'
import './App.css'
import { Pomodoro } from './components/Pomodoro'
import { Checklist } from './components/Checklist'
import { Noteboard } from './components/noteboard'
import { Ambientmixer } from './components/ambientmixer'
import {Vintagephone} from './components/vintagephone'

function LiveClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    // Cleanup prevents duplicate intervals in React StrictMode
    return () => clearInterval(timerId);
  }, []);

  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <div className="text-lg font-mono font-bold tracking-wider text-slate-100">
      {formattedTime}
    </div>
  );
}

function Navbar() {
  return (
    <nav className='flex bg-[#090e1a] justify-between text-white h-14 items-center px-6'>
      <div className='flex gap-2 items-center'>
        <img src='src/assets/logo.png' alt='Logo' className='h-12 w-12'></img>
        <div className='flex flex-col '>
        <span className='text-cyan-400 text-2xl font-mono font-bold tracking-wider '>Study Bunker</span>
        <span className='text-slate-400 text-sm font-mono font-bold tracking-wider '>Solo Mode • Local Session</span>
        </div>
      </div>
      <LiveClock />
    </nav>
  )
}

function Main(){
  return (
  <main className="flex-1 min-h-0 p-4 grid grid-cols-1 lg:grid-cols-[1fr_1fr_340px] grid-rows-[1fr_1.15fr] gap-4">
    
    {/* 1. Ambient Mixer (Top-Left) */}
    <section className="bg-[#0d1322] border border-slate-800/90 rounded-2xl p-4">
      <Ambientmixer />
    </section>

    {/* 2. Pomodoro Timer (Top-Center) */}
    <section className="bg-[#0d1322] border border-slate-800/90 rounded-2xl p-4">
      <Pomodoro />
    </section>

    {/* 3. Vintage Phone (Right Column, spans 2 rows) */}
    <aside className="lg:row-span-2 bg-slate-900 border-2 border-slate-700/80 rounded-[28px] p-4">
      <Vintagephone />
    </aside>

    {/* 4. Task Checklist + Sticky Board (Bottom-Left, spans 2 columns) */}
    <section className="lg:col-span-2 bg-[#0d1322] border border-slate-800/90 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4 min-h-0">
      <div className="bunker-scroll border-r border-slate-800/80 pr-4 min-h-0"><Checklist /></div>
      <div className='bunker-scroll border-r border-slate-800/80 pr-4 min-h-0'><Noteboard /></div>
    </section>

  </main>
  )
}
function App() {

  return (
    <div className='h-screen w-screen flex flex-col overflow-hidden bg-[#070b14]'>
    <Navbar />
    <Main />
    </div>
  )
}

export default App
