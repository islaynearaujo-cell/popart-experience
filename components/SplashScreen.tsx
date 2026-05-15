'use client';

import { useEffect, useState } from 'react';

interface SplashScreenProps {
  onDone: () => void;
}

export default function SplashScreen({ onDone }: SplashScreenProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2200);
    const t4 = setTimeout(() => onDone(), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onDone]);

  const colors = ['#FF2D55', '#0057FF', '#00E5FF', '#FF3EA5'];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center transition-all duration-500"
      style={{ backgroundColor: colors[phase % colors.length] }}
    >
      {/* Ben-Day dots overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, #1A1A1A 22%, transparent 22%)',
          backgroundSize: '14px 14px',
        }}
      />

      <div className="relative z-10 text-center px-8">
        {/* POW! burst */}
        <div
          className={`transition-all duration-300 ${phase >= 1 ? 'animate-pop-in' : 'opacity-0 scale-0'}`}
        >
          <div
            className="inline-block mb-4 px-8 py-4 comic-text"
            style={{
              backgroundColor: '#FFE800',
              border: '6px solid #1A1A1A',
              boxShadow: '8px 8px 0 #1A1A1A',
              fontSize: 'clamp(48px, 15vw, 120px)',
              color: '#1A1A1A',
              transform: 'rotate(-3deg)',
            }}
          >
            POW!
          </div>
        </div>

        {/* Tagline */}
        <div
          className={`mt-4 transition-all duration-300 ${phase >= 2 ? 'animate-slide-up' : 'opacity-0 translate-y-10'}`}
        >
          <p
            className="comic-text"
            style={{
              fontSize: 'clamp(18px, 5vw, 36px)',
              color: '#FFFEF0',
              textShadow: '3px 3px 0 #1A1A1A',
            }}
          >
            Bem-vindo ao universo
          </p>
          <p
            className="comic-text"
            style={{
              fontSize: 'clamp(28px, 8vw, 64px)',
              color: '#FFE800',
              textShadow: '4px 4px 0 #1A1A1A',
            }}
          >
            Pop Art
          </p>
        </div>

        {/* Loading dots */}
        <div
          className={`mt-8 flex gap-3 justify-center transition-all duration-300 ${phase >= 3 ? 'opacity-100' : 'opacity-0'}`}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                backgroundColor: '#FFFEF0',
                border: '3px solid #1A1A1A',
                animation: `wiggle ${0.4 + i * 0.15}s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
