import { useState, useEffect } from 'react';

const CLICK_SOUND_URL = 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3';

export function useSound() {
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const a = new Audio(CLICK_SOUND_URL);
    a.volume = 0.2;
    setAudio(a);
  }, []);

  const playClick = () => {
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => console.log('Audio play blocked', e));
    }
  };

  return { playClick };
}
