'use client';

import { useRef, useState } from 'react';

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <section className="px-4 py-8">
      {/* Section label */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="comic-text px-4 py-2 text-white"
          style={{
            backgroundColor: '#FF2D55',
            border: '4px solid #1A1A1A',
            boxShadow: '4px 4px 0 #1A1A1A',
            fontSize: 22,
            transform: 'rotate(-1deg)',
          }}
        >
          ▶ O FILME
        </div>
        <div
          className="speech-bubble px-4 py-2 comic-text"
          style={{ fontSize: 14, color: '#1A1A1A' }}
        >
          Assista!
        </div>
      </div>

      {/* Video container */}
      <div
        className="relative w-full max-w-2xl mx-auto halftone"
        style={{
          border: '6px solid #1A1A1A',
          boxShadow: '10px 10px 0 #1A1A1A',
          backgroundColor: '#1A1A1A',
        }}
      >
        {/* Lichtenstein-style corner marks */}
        <div className="absolute top-0 left-0 w-4 h-4 bg-white z-10" style={{ borderBottom: '3px solid #1A1A1A', borderRight: '3px solid #1A1A1A' }} />
        <div className="absolute top-0 right-0 w-4 h-4 bg-white z-10" style={{ borderBottom: '3px solid #1A1A1A', borderLeft: '3px solid #1A1A1A' }} />
        <div className="absolute bottom-0 left-0 w-4 h-4 bg-white z-10" style={{ borderTop: '3px solid #1A1A1A', borderRight: '3px solid #1A1A1A' }} />
        <div className="absolute bottom-0 right-0 w-4 h-4 bg-white z-10" style={{ borderTop: '3px solid #1A1A1A', borderLeft: '3px solid #1A1A1A' }} />

        {/* Placeholder when no video */}
        <div
          className="w-full aspect-video flex flex-col items-center justify-center relative overflow-hidden"
          style={{
            backgroundImage: 'radial-gradient(circle, #0057FF 22%, transparent 22%)',
            backgroundSize: '16px 16px',
            backgroundColor: '#00E5FF',
          }}
        >
          <div
            className="comic-text text-center z-10"
            style={{
              fontSize: 'clamp(20px, 6vw, 48px)',
              color: '#FFE800',
              textShadow: '4px 4px 0 #1A1A1A',
              padding: '0 16px',
            }}
          >
            SEU VÍDEO<br />AQUI
          </div>
          <div
            className="mt-4 comic-text"
            style={{ fontSize: 13, color: '#FFFEF0', textShadow: '2px 2px 0 #1A1A1A' }}
          >
            Substitua /public/video.mp4
          </div>
        </div>

        {/* Uncomment below and remove placeholder above when you have video.mp4 */}
        {/*
        <video
          ref={videoRef}
          className="w-full aspect-video object-cover"
          src="/video.mp4"
          playsInline
          muted={muted}
          loop
          poster="/video-poster.jpg"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        */}

        {/* Controls bar */}
        <div
          className="flex gap-3 items-center px-4 py-3"
          style={{ borderTop: '4px solid #1A1A1A', backgroundColor: '#FFE800' }}
        >
          <button
            onClick={togglePlay}
            className="comic-text px-4 py-2 transition-transform active:scale-95"
            style={{
              backgroundColor: '#FF2D55',
              border: '3px solid #1A1A1A',
              boxShadow: '3px 3px 0 #1A1A1A',
              color: '#FFFEF0',
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            {playing ? '⏸ PAUSE' : '▶ PLAY'}
          </button>

          <button
            onClick={toggleMute}
            className="comic-text px-4 py-2 transition-transform active:scale-95"
            style={{
              backgroundColor: '#0057FF',
              border: '3px solid #1A1A1A',
              boxShadow: '3px 3px 0 #1A1A1A',
              color: '#FFFEF0',
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            {muted ? '🔇 SOM' : '🔊 MUDO'}
          </button>

          <div className="ml-auto comic-text" style={{ fontSize: 12, color: '#1A1A1A' }}>
            POW! FILMS
          </div>
        </div>
      </div>
    </section>
  );
}
