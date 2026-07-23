import React from 'react';

const RecentHistory = ({ history, onSelect }) => {
  return (
    <div className="bg-zinc-900/80 border border-zinc-800 p-5 rounded-[24px] animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm uppercase tracking-[0.3em] font-bold text-yellow-500">Recent Picks</h3>
        <span className="text-[11px] text-zinc-500">{history.length} saved</span>
      </div>

      {history.length === 0 ? (
        <p className="text-zinc-500 text-sm leading-relaxed">
          Roll a song to build your recent picks.
        </p>
      ) : (
        <div className="space-y-3">
          {history.map((song, index) => (
            <button
              key={song.videoId ?? `${song.nameEng}-${index}`}
              type="button"
              onClick={() => onSelect(song)}
              className="w-full group flex items-center gap-3 p-3 rounded-3xl bg-zinc-950/90 hover:bg-zinc-800 transition"
            >
              <div className="w-14 h-14 rounded-2xl overflow-hidden bg-zinc-800 shrink-0 border border-zinc-800">
                <img
                  src={song.thumbnail}
                  alt={song.nameEng}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left min-w-0">
                <p className="text-sm font-semibold truncate">{song.nameEng}</p>
                <p className="text-[11px] text-zinc-500 truncate">{song.nameJap}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentHistory;
