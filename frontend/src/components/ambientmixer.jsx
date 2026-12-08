import { useEffect, useRef, useState } from "react";
import campfire from "../assets/campfire.mp3";
import rain from "../assets/heavy-rain.mp3";
import brownnoise from "../assets/brown-noise.wav";
import crickets from "../assets/crickets.mp3";
import thunder from "../assets/thunder.mp3";
import waves from "../assets/waves.mp3";

const AUDIOLIST = [
  { id: 1, title: "Campfire", src: campfire },
  { id: 2, title: "Rain", src: rain },
  { id: 3, title: "Brown Noise", src: brownnoise },
  { id: 4, title: "Crickets", src: crickets },
  { id: 5, title: "Thunder", src: thunder },
  { id: 6, title: "Waves", src: waves },
];

const INITIAL_VOLUMES = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

function AudioPlayer({ src, title, volume, onVolumeChange }) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
    if (volume > 0 && audio.paused) {
      audio.play();
    } else if (volume === 0 && !audio.paused) {
      audio.pause();
    }
  }, [volume]);

  return (
    <div
      className={`flex flex-col gap-2 p-2.5 rounded-xl border transition-colors ${
        volume > 0
          ? "bg-cyan-500/10 border-cyan-400/50"
          : "bg-slate-900/60 border-slate-800"
      }`}
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => onVolumeChange(volume > 0 ? 0 : 0.5)}
          className="text-sm font-medium text-slate-200 hover:text-cyan-300 cursor-pointer text-left"
        >
          {title}
        </button>
        <span className="text-xs text-slate-400">
          {Math.round(volume * 100)}%
        </span>
      </div>

      <audio ref={audioRef} src={src} loop preload="none" />

      <input
        type="range"
        value={volume}
        min={0}
        max={1}
        step={0.01}
        onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
        className="w-full accent-cyan-400 cursor-pointer"
      />
    </div>
  );
}

export function Ambientmixer() {
  const [volumes, setVolumes] = useState(INITIAL_VOLUMES);

  const hasActiveSound = Object.values(volumes).some((v) => v > 0);

  function handleVolumeChange(id, newVolume) {
    setVolumes((prev) => ({ ...prev, [id]: newVolume }));
  }

  function handleMuteAll() {
    setVolumes(INITIAL_VOLUMES);
  }

  return (
    <div className="flex flex-col h-full min-h-0 justify-between">
      <div className="flex items-center justify-between shrink-0">
        <span className="text-white font-bold text-lg">
          Ambient Sound Mixer
        </span>
        <button
          type="button"
          onClick={handleMuteAll}
          disabled={!hasActiveSound}
          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-opacity"
        >
          Mute All
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 my-auto">
        {AUDIOLIST.map((audio) => (
          <AudioPlayer
            key={audio.id}
            title={audio.title}
            src={audio.src}
            volume={volumes[audio.id]}
            onVolumeChange={(val) => handleVolumeChange(audio.id, val)}
          />
        ))}
      </div>
    </div>
  );
}