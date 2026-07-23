import React, { useEffect, useState } from 'react';
import { fetchSongs } from './api/googleSheets';
import { useGacha } from './hooks/useGacha';
import GachaCard from './components/GachaCard';
import MusicPlayer from './components/MusicPlayer';
import RollButton from './components/RollButton';
import RecentHistory from './components/RecentHistory';
import { Music, BookOpen } from 'lucide-react';

function App() {
  const [allSongs, setAllSongs] = useState([]);
  const { isRolling, displaySong, result, roll, history, selectHistory } = useGacha(allSongs);

  useEffect(() => {
    fetchSongs().then(setAllSongs);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-600 rounded-xl mb-3 rotate-3 shadow-lg">
          <Music size={24} className="text-white" />
        </div>
        <h1 className="text-3xl font-black tracking-tighter italic uppercase font-serif">Song Gacha</h1>
        <p className="text-zinc-600 text-[10px] mt-1 uppercase tracking-widest font-bold font-sans">Auto Update From Drive</p>
      </div>

      <div className="w-full max-w-[450px] flex flex-col gap-5">
        
        {/* 1. Thẻ bài hát */}
        <GachaCard song={displaySong} isRolling={isRolling} />
        
        {/* 2. Khung Meaning - Luôn hiện khi có kết quả */}
        {!isRolling && result && (
          <div className="bg-zinc-900/40 border border-zinc-800/60 p-5 rounded-[2rem] animate-in fade-in slide-in-from-bottom-2 duration-500 shadow-inner">
             <div className="flex items-center gap-2 mb-3 text-yellow-600/60">
                <BookOpen size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">Story & Meaning</span>
             </div>
             
             {/* Thẻ div chứa nội dung có scroll cố định chiều cao */}
             <div className="h-24 overflow-y-auto pr-2 custom-scrollbar">
                {result.meaning ? (
                  <p className="text-zinc-300 text-sm leading-relaxed italic font-light">
                    "{result.meaning}"
                  </p>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <p className="text-zinc-600 text-xs italic tracking-wide">
                      There is no further information about this song...
                    </p>
                  </div>
                )}
             </div>
          </div>
        )}

        {/* 3. Nút Quay */}
        <RollButton onClick={roll} isRolling={isRolling} disabled={allSongs.length === 0} />

        {/* 4. Recent history */}
        <RecentHistory history={history} onSelect={selectHistory} />

        {/* Trình phát nhạc */}
        {!isRolling && result && (
          <MusicPlayer
            videoId={result.videoId}
            thumbnail={result.thumbnail}
            videoPlatform={result.videoPlatform}
          />
        )}
      </div>

      {/* Loading Screen */}
      {allSongs.length === 0 && (
        <div className="fixed inset-0 bg-black flex items-center justify-center z-[10000]">
          <div className="w-8 h-8 border-2 border-yellow-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
}

export default App;