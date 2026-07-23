import React from 'react';
import { Mic2, User, PenTool, Quote } from 'lucide-react';

const GachaCard = ({ song, isRolling }) => {
  if (!song) return (
    <div className="h-80 flex items-center justify-center border-2 border-dashed border-zinc-700 rounded-3xl text-zinc-500 italic font-sans">
      Sẵn sàng quay thưởng...
    </div>
  );

  return (
    <div className={`bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-zinc-800 shadow-2xl transition-all duration-500 ${isRolling ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
      
      {/* KHUNG ẢNH BÌA */}
      <div className="relative h-72 bg-black">
        {song.thumbnail ? (
          <img 
            src={song.thumbnail} 
            className="w-full h-full object-cover opacity-60" 
            alt="Cover" 
          />
        ) : (
          <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-zinc-600">No Image</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
        
        {/* TIÊU ĐỀ BÀI HÁT */}
        <div className="absolute bottom-6 left-8 right-8">
          <h2 className="text-3xl font-black text-yellow-500 uppercase tracking-tighter leading-tight drop-shadow-2xl line-clamp-2">
            {song.nameEng}
          </h2>
          <p className="text-zinc-300 italic text-sm mt-1 opacity-70 truncate">
            {song.nameJap}
          </p>
        </div>
      </div>
      
      {/* THÔNG TIN CHI TIẾT (Đã thêm Arranger và Lyricist) */}
      <div className="p-8">
        <div className="grid grid-cols-2 gap-y-5 gap-x-6 text-[13px] border-t border-zinc-800/50 pt-6">
          
          <div className="flex items-center gap-2.5 text-zinc-300">
            <Mic2 size={16} className="text-blue-500 shrink-0"/> 
            <span className="truncate"><b>Voice:</b> {song.voice}</span>
          </div>

          <div className="flex items-center gap-2.5 text-zinc-300">
            <User size={16} className="text-green-500 shrink-0"/> 
            <span className="truncate"><b>Comp:</b> {song.composer}</span>
          </div>

          <div className="flex items-center gap-2.5 text-zinc-300">
            <PenTool size={16} className="text-purple-500 shrink-0"/> 
            <span className="truncate"><b>Arr:</b> {song.arranger}</span>
          </div>

          <div className="flex items-center gap-2.5 text-zinc-300">
            <Quote size={16} className="text-pink-500 shrink-0"/> 
            <span className="truncate"><b>Lyric:</b> {song.lyricist}</span>
          </div>

        </div>
        {/* Đã xóa dòng ghi chú "Dữ liệu từ Project Sekai Drive" ở đây */}
      </div>
    </div>
  );
};

export default GachaCard;