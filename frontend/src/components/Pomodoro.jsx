import { useState, useEffect } from 'react';

function checknotificationperm(){
  if ('Notification' in window && Notification.permission === 'default') {
  Notification.requestPermission();
  }
}

function sendNotification(){
  if ('Notification' in window && Notification.permission === 'granted'){
    new Notification(
      "Session Timer Ended", {
        body: "Your Timer is Up!! Relax Now!!"
      }
    )
  }
}

export function Pomodoro() {
  const [activeTab, setActiveTab] = useState('stopwatch');
  const [timeSpent, setTimeSpent] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [inputH, setInputH] = useState('');
  const [inputM, setInputM] = useState('');
  const [inputS, setInputS] = useState('');
  const [totaltime, setTotalTime] = useState(() => {
    return Number(localStorage.getItem('totaltime')) || 0;
  });

  function handleTimeInput(value, setter, max = 99) {
    const cleaned = value.replace(/\D/g, '').slice(0, 2);
    if (cleaned === '') {
      setter('');
      return;
    }
    const num = Math.min(Number(cleaned), max);
    setter(String(num));
  }

  function handleStartPause() {
    if (isRunning) {
      setIsRunning(false);
      return;
    }

    checknotificationperm();
    if (timeLeft > 0) {
      setIsRunning(true);
      return;
    }

    const totalSeconds =
      Number(inputH) * 3600 + Number(inputM) * 60 + Number(inputS);

    if (totalSeconds > 0) {
      setTimeLeft(totalSeconds);
      setIsRunning(true);
    }
  }

  useEffect(() => {
    if (!isRunning) return;

    const startTime = Date.now();
    const initialTimeLeft = timeLeft;
    const initialTimeSpent = timeSpent;
    const initialTotalTime = totaltime;

    const syncClock = () => {
      const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);

      if (activeTab === 'timer') {
        const remaining = Math.max(0, initialTimeLeft - elapsedSeconds);
        const actualLogged = Math.min(elapsedSeconds, initialTimeLeft);

        setTimeLeft(remaining);
        setTotalTime(initialTotalTime + actualLogged);

        if (remaining === 0) {
          sendNotification();
          setIsRunning(false);
        }
      } else {
        setTimeSpent(initialTimeSpent + elapsedSeconds);
        setTotalTime(initialTotalTime + elapsedSeconds);
      }
    };

    const timerId = setInterval(syncClock, 250);
    document.addEventListener('visibilitychange', syncClock);

    return () => {
      clearInterval(timerId);
      document.removeEventListener('visibilitychange', syncClock);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, activeTab]);

  useEffect(() => {
    localStorage.setItem('totaltime', String(totaltime));
  }, [totaltime]);

  return (
    <div className="flex flex-col justify-between h-full items-center min-w-0">
      <div className="flex flex-wrap justify-between w-full items-center gap-2 mb-4">
        <span className="text-lg sm:text-xl font-bold text-white">Focus Clock</span>
        <div className="flex gap-1 rounded-full bg-slate-900/90 border border-slate-800 p-1 text-xs font-medium">
          <button
            onClick={() => { setActiveTab('stopwatch'); setIsRunning(false); }}
            className={`rounded-full px-2.5 sm:px-3 py-1 transition-all cursor-pointer ${
              activeTab === 'stopwatch'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            Stopwatch
          </button>
          <button
            onClick={() => { setActiveTab('timer'); setIsRunning(false); }}
            className={`rounded-full px-2.5 sm:px-3 py-1 transition-all cursor-pointer ${
              activeTab === 'timer'
                ? 'bg-violet-500/20 text-violet-300 border border-violet-400/40 shadow-[0_0_10px_rgba(167,139,250,0.2)]'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            Timer
          </button>
        </div>
      </div>

      {activeTab === 'stopwatch' ? (
        <div className="w-full flex flex-col gap-3 font-mono font-bold text-cyan-400 border-b border-slate-800/80 mb-4 pb-5 items-center">
          <div className="flex items-center justify-center text-4xl sm:text-5xl xl:text-6xl">
            <span className="text-white">
              {String(Math.floor(timeSpent / 3600)).padStart(2, '0')}
            </span>
            <span className="text-slate-500 mx-1">:</span>
            <span className="text-violet-400 drop-shadow-[0_0_12px_rgba(167,139,250,0.4)]">
              {String(Math.floor((timeSpent % 3600) / 60)).padStart(2, '0')}
            </span>
            <span className="text-slate-500 mx-1">:</span>
            <span className="text-violet-400 drop-shadow-[0_0_12px_rgba(167,139,250,0.4)]">
              {String(Math.floor(timeSpent % 60)).padStart(2, '0')}
            </span>
          </div>

          <div className="flex gap-3 sm:gap-4 p-1 text-xs font-medium">
            <button
              className="rounded-md bg-indigo-950/60 hover:bg-slate-800 text-white text-base sm:text-xl px-4 py-1.5 transition cursor-pointer"
              onClick={() => setIsRunning(!isRunning)}
            >
              {isRunning ? 'Pause' : 'Start'}
            </button>
            <button
              className="rounded-md bg-slate-900/60 hover:bg-slate-800 text-white text-base sm:text-xl px-4 py-1.5 transition cursor-pointer"
              onClick={() => { setTimeSpent(0); setIsRunning(false); }}
            >
              Reset
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full flex flex-col gap-3 font-mono font-bold text-cyan-400 border-b border-slate-800/80 mb-4 pb-5 items-center">
          {timeLeft > 0 ? (
            <div className="flex items-center justify-center text-4xl sm:text-5xl xl:text-6xl">
              <span className="text-white">
                {String(Math.floor(timeLeft / 3600)).padStart(2, '0')}
              </span>
              <span className="text-slate-500 mx-1">:</span>
              <span className="text-violet-400 drop-shadow-[0_0_12px_rgba(167,139,250,0.4)]">
                {String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0')}
              </span>
              <span className="text-slate-500 mx-1">:</span>
              <span className="text-violet-400 drop-shadow-[0_0_12px_rgba(167,139,250,0.4)]">
                {String(Math.floor(timeLeft % 60)).padStart(2, '0')}
              </span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 font-mono font-bold">

              <div className="flex flex-col items-center">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="00"
                  value={inputH}
                  onChange={(e) => handleTimeInput(e.target.value, setInputH, 99)}
                  onKeyDown={(e) => e.key === 'Enter' && handleStartPause()}
                  className="w-16 sm:w-20 xl:w-24 bg-slate-900/80 border border-slate-800 focus:border-violet-400/70 focus:outline-none rounded-xl py-1.5 sm:py-2 text-center text-3xl sm:text-4xl xl:text-5xl text-white placeholder:text-slate-700 transition-colors"
                />
                <span className="text-[10px] text-slate-500 mt-1.5 tracking-widest">HRS</span>
              </div>

              <span className="text-2xl sm:text-4xl text-slate-600 pb-5">:</span>

              <div className="flex flex-col items-center">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="00"
                  value={inputM}
                  onChange={(e) => handleTimeInput(e.target.value, setInputM, 59)}
                  onKeyDown={(e) => e.key === 'Enter' && handleStartPause()}
                  className="w-16 sm:w-20 xl:w-24 bg-slate-900/80 border border-slate-800 focus:border-violet-400/70 focus:outline-none rounded-xl py-1.5 sm:py-2 text-center text-3xl sm:text-4xl xl:text-5xl text-violet-400 placeholder:text-slate-700 transition-colors"
                />
                <span className="text-[10px] text-slate-500 mt-1.5 tracking-widest">MIN</span>
              </div>

              <span className="text-2xl sm:text-4xl text-slate-600 pb-5">:</span>

              <div className="flex flex-col items-center">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="00"
                  value={inputS}
                  onChange={(e) => handleTimeInput(e.target.value, setInputS, 59)}
                  onKeyDown={(e) => e.key === 'Enter' && handleStartPause()}
                  className="w-16 sm:w-20 xl:w-24 bg-slate-900/80 border border-slate-800 focus:border-violet-400/70 focus:outline-none rounded-xl py-1.5 sm:py-2 text-center text-3xl sm:text-4xl xl:text-5xl text-violet-400 placeholder:text-slate-700 transition-colors"
                />
                <span className="text-[10px] text-slate-500 mt-1.5 tracking-widest">SEC</span>
              </div>
            </div>
          )}

          <div className="flex gap-3 sm:gap-4 p-1 text-xs font-medium">
            <button
              className="rounded-md bg-indigo-950/60 hover:bg-slate-800 text-white text-base sm:text-xl px-4 py-1.5 transition cursor-pointer"
              onClick={handleStartPause}
            >
              {isRunning ? 'Pause' : 'Start'}
            </button>
            <button
              className="rounded-md bg-slate-900/60 hover:bg-slate-800 text-white text-base sm:text-xl px-4 py-1.5 transition cursor-pointer"
              onClick={() => { setTimeLeft(0); setIsRunning(false); setInputH(''); setInputM(''); setInputS(''); }}
            >
              Reset
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap justify-between items-center gap-2 w-full text-xs font-mono pt-1">
        <span className="text-slate-400">
          All-Time Log:{' '}
          <strong className="text-violet-400 font-semibold">
            {Math.floor(totaltime / 3600)}hrs{' '}
            {Math.floor((totaltime / 60) % 60)}mins{' '}
            {Math.floor(totaltime % 60)}secs
          </strong>
        </span>

        <button
          onClick={() => setTotalTime(0)}
          className="px-2.5 py-1 rounded-md bg-slate-900/80 text-slate-400 border border-slate-800 hover:bg-rose-500/15 hover:text-rose-400 hover:border-rose-500/40 transition-colors cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  );
}


