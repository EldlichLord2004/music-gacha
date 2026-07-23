import { useState, useEffect, useRef } from 'react';

export const useGacha = (songs) => {
  const [isRolling, setIsRolling] = useState(false);
  const [displaySong, setDisplaySong] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const addHistory = (song) => {
    setHistory((prev) => {
      const next = [song, ...prev.filter((item) => item.videoId !== song.videoId)];
      return next.slice(0, 6);
    });
  };

  const selectHistory = (song) => {
    if (!song) return;
    setDisplaySong(song);
    setResult(song);
  };

  const roll = () => {
    if (songs.length === 0 || isRolling) return;

    setIsRolling(true);
    setResult(null);
    let counter = 0;
    const maxRolls = 25; // Số lần nhảy trước khi dừng

    intervalRef.current = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * songs.length);
      setDisplaySong(songs[randomIndex]);
      counter++;

      if (counter >= maxRolls) {
        clearInterval(intervalRef.current);
        const finalSong = songs[randomIndex];
        setResult(finalSong);
        setDisplaySong(finalSong);
        addHistory(finalSong);
        setIsRolling(false);
      }
    }, 80);
  };

  return { isRolling, displaySong, result, roll, history, selectHistory };
};