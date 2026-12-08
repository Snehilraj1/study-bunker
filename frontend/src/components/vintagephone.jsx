import { SkipBack, Play, Pause, SkipForward, Square, Volume2 } from "lucide-react";
import { useState, useRef } from "react";

const links = [
  {
    id: 1, channel: "01", name: "Lofi Girl", subtitle: "Chill Lofi Beats to Study", type: "playlist",
    embedId: "PLD4WCKZfeUfs&si=Euk42nfEot5YMaMO"
  },
  {
    id: 2, channel: "02", name: "Dark Ambience", subtitle: "Dark Ambience Music", type: "playlist",
    embedId: "PLTzf2areG2JM&si=bygKD88DC-LLHiUa"
  },
  {
    id: 3, channel: "03", name: "Classical Music", subtitle: "Classical Music to Enjoy", type: "playlist",
    embedId: "PLQeNnUhxlgjU&si=Rk77siTXwyryTFyu"
  },
  {
    id: 4, channel: "04", name: "Relaxing Songs", subtitle: "Relaxing Music to Enjoy", type: "playlist",
    embedId: "PLdNwKmPsS9EQBVXrmmWSoaG_lchw2O01n&si=yOBvqctPKeDc1iuV"
  },
  {
    id: 5, channel: "05", name: "Bollywood Lofi", subtitle: "Bollywood Lofi", type: "playlist",
    embedId: "PL115iZFgSUHaEbv9Why0FV7jvAN4qREdJ&si=MPdxoPZUK8pE5Gbz"
  },
  {
    id: 6, channel: "06", name: "Anime Lofi", subtitle: "Anime Lofi", type: "playlist",
    embedId: "PLl578ZPbYIlFcSxuka8Km37VgbUYUWI5p&si=JR-n0fIFOIEjiHcj"
  },
  {
    id: 7, channel: "07", name: "Custom User Link", subtitle: "Custom Stream", type: "playlist",
    embedId: ""
  },
];

function createEmbedink(id) {
  return `https://www.youtube.com/embed/videoseries?list=${id}&enablejsapi=1&controls=0&disablekb=1&origin=${window.location.origin}`;
}

function buildEmbedUrl(rawInput) {
  try {
    const trimmed = rawInput.trim();
    const normalized = trimmed.startsWith("http") ? trimmed : `https://${trimmed}`;
    const url = new URL(normalized);
    const params = `enablejsapi=1&controls=0&disablekb=1&origin=${window.location.origin}`;

    const listId = url.searchParams.get("list");
    if (listId) {
      return `https://www.youtube.com/embed/videoseries?list=${listId}&${params}`;
    }

    let videoId = url.searchParams.get("v");
    if (!videoId && url.hostname.includes("youtu.be")) {
      videoId = url.pathname.slice(1).split("/")[0];
    } else if (
      !videoId &&
      (url.pathname.startsWith("/live/") || url.pathname.startsWith("/embed/"))
    ) {
      videoId = url.pathname.split("/")[2];
    }

    if (videoId && videoId.length === 11) {
      return `https://www.youtube.com/embed/${videoId}?${params}`;
    }

    return null;
  } catch {
    return null;
  }
}

export function Vintagephone() {
  const [activeid, Setactiveid] = useState(
    `https://www.youtube.com/embed/videoseries?list=PLD4WCKZfeUfs&si=Euk42nfEot5YMaMO&enablejsapi=1&controls=0&disablekb=1&origin=${window.location.origin}`
  );
  const iframeRef = useRef(null);
  const [isplaying, setIsplaying] = useState(false);
  const [focusedid, setFocusedid] = useState(1);
  const [customlink, setCustomlink] = useState("");

  function sendCommand(func, args = []) {
    const iframe = iframeRef.current;
    if (!iframe?.contentWindow) return;

    iframe.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func,
        args,
      }),
      "https://www.youtube.com"
    );
  }

  function handleChangeMusic(id, embedid) {
    const url = createEmbedink(embedid);
    setIsplaying(false);
    Setactiveid(url);
    setFocusedid(id);
  }

  function handleCustomlink(e) {
    e?.preventDefault();
    const url = buildEmbedUrl(customlink);
    if (!url) return;
    setIsplaying(false);
    Setactiveid(url);
    setCustomlink("");
    setFocusedid(7);
  }

  return (
    <div className="h-full flex flex-col justify-between gap-3.5 min-w-0">
      <div className="flex flex-col gap-3">
        <span className="text-white font-bold text-base sm:text-lg">Music Player</span>

        <div className="bg-[#060D17] border border-cyan-500/30 rounded-xl p-3 font-mono min-w-0">
          <div className="flex justify-between text-[10px] text-cyan-400/60 uppercase tracking-widest">
            <span>Station</span>
            <span>CH:</span>
          </div>
          <div className="flex justify-between gap-2 text-amber-400 font-bold text-sm mt-0.5">
            <span className="truncate">{links[focusedid - 1].name}</span>
            <span className="shrink-0">{links[focusedid - 1].channel}</span>
          </div>
        </div>
        <div className="bg-[#161F33] p-1.5 rounded-xl border border-slate-700/70 shadow-inner">
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-slate-950">
            <iframe
              ref={iframeRef}
              src={activeid}
              title="Lofi Radio Stream"
              allow="autoplay"
              className="w-full h-full border-0 pointer-events-none scale-[1.03]"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-1.5">
          {links.map((item) =>
            item.id !== 7 ? (
              <MusicButton
                key={item.id}
                id={item.id}
                channel={item.channel}
                name={item.name}
                subtitle={item.subtitle}
                embedId={item.embedId}
                handleChangeMusic={handleChangeMusic}
                focusedid={focusedid}
              />
            ) : null
          )}
        </div>
        <form onSubmit={handleCustomlink} className="flex gap-1.5">
          <input
            type="text"
            value={customlink}
            onChange={(e) => setCustomlink(e.target.value)}
            className="flex-1 min-w-0 bg-slate-950/90 border border-slate-800 rounded-lg focus:border-cyan-500/60 outline-none px-2.5 py-1.5 text-xs text-slate-200 placeholder:text-slate-500"
            placeholder="Paste a YouTube Link..."
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 shrink-0 cursor-pointer"
          >
            Load
          </button>
        </form>
      </div>
      <div className="flex flex-col gap-3 pt-1">
        <div className="grid grid-cols-4 gap-2">
          <button
            type="button"
            className="h-9 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center text-slate-300 active:translate-y-0.5 transition cursor-pointer"
            onClick={() => sendCommand("previousVideo")}
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="h-9 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center text-slate-300 active:translate-y-0.5 transition cursor-pointer"
            onClick={() => {
              isplaying ? sendCommand("pauseVideo") : sendCommand("playVideo");
              setIsplaying(!isplaying);
            }}
          >
            {isplaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            className="h-9 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center text-slate-300 active:translate-y-0.5 transition cursor-pointer"
            onClick={() => sendCommand("nextVideo")}
          >
            <SkipForward className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="h-9 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center text-slate-300 active:translate-y-0.5 transition cursor-pointer"
            onClick={() => {
              sendCommand("stopVideo");
              setIsplaying(false);
            }}
          >
            <Square className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <Volume2 className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            onChange={(e) => sendCommand("setVolume", [e.target.value])}
            className="w-full h-1.5 bg-slate-800 rounded-lg accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

function MusicButton({ id, channel, name, embedId, handleChangeMusic, focusedid }) {
  const isActive = focusedid === id;
  return (
    <button
      type="button"
      onClick={() => {
        if (!isActive) handleChangeMusic(id, embedId);
      }}
      className={`w-full min-w-0 flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition cursor-pointer ${
        isActive
          ? "bg-cyan-500/15 border-cyan-400/60 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.12)]"
          : "bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full shrink-0 ${
          isActive
            ? "bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.9)]"
            : "border border-slate-600"
        }`}
      />
      <span className="font-mono text-[10px] opacity-60 shrink-0">{channel}</span>
      <span className="truncate">{name}</span>
    </button>
  );
}