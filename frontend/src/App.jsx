import { useState, useEffect } from 'react'
import './App.css'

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
function App() {
  return (
    <div className='h-screen w-screen flex flex-col overflow-hidden bg-[#070b14]'>
    <Navbar />
    </div>
  )
}

export default App
