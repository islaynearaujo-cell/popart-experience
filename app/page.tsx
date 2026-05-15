'use client';

import { useState, useCallback } from 'react';
import SplashScreen from '@/components/SplashScreen';
import HeroVideo from '@/components/HeroVideo';
import WarholGallery from '@/components/WarholGallery';
import QRSection from '@/components/QRSection';

// Update this to your Vercel URL after deploy
const SITE_URL = 'https://popart-experience.vercel.app';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashDone = useCallback(() => setShowSplash(false), []);

  return (
    <>
      {showSplash && <SplashScreen onDone={handleSplashDone} />}

      <div style={{ minHeight: '100vh', backgroundColor: '#FFE800' }}>
        {/* Header */}
        <header
          className="relative overflow-hidden"
          style={{
            backgroundColor: '#FF2D55',
            borderBottom: '6px solid #1A1A1A',
          }}
        >
          {/* Ben-Day dots background */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.2) 22%, transparent 22%)',
              backgroundSize: '14px 14px',
            }}
          />

          <div className="relative z-10 px-4 py-6 text-center">
            {/* Kicker */}
            <div
              className="inline-block mb-3 px-3 py-1 comic-text"
              style={{
                backgroundColor: '#FFE800',
                border: '3px solid #1A1A1A',
                fontSize: 12,
                color: '#1A1A1A',
                transform: 'rotate(-1.5deg)',
              }}
            >
              ESCANEOU? BEM-VINDO!
            </div>

            {/* Main title */}
            <h1
              className="comic-text block"
              style={{
                fontSize: 'clamp(40px, 12vw, 96px)',
                color: '#FFE800',
                textShadow: '5px 5px 0 #1A1A1A',
                lineHeight: 1,
              }}
            >
              POP ART
            </h1>
            <h2
              className="comic-text block mt-1"
              style={{
                fontSize: 'clamp(18px, 5vw, 40px)',
                color: '#FFFEF0',
                textShadow: '3px 3px 0 #1A1A1A',
              }}
            >
              EXPERIENCE
            </h2>

            {/* Speech bubble tagline */}
            <div className="flex justify-center mt-5">
              <div
                className="speech-bubble px-5 py-3"
                style={{ maxWidth: 300 }}
              >
                <p className="comic-text" style={{ fontSize: 15, color: '#1A1A1A' }}>
                  Mergulhe no mundo mais colorido da arte!
                </p>
              </div>
            </div>

            {/* WOW badge */}
            <div className="mt-6">
              <span
                className="comic-text animate-wiggle inline-block"
                style={{
                  fontSize: 'clamp(14px, 4vw, 24px)',
                  backgroundColor: '#0057FF',
                  color: '#FFE800',
                  border: '4px solid #1A1A1A',
                  boxShadow: '4px 4px 0 #1A1A1A',
                  padding: '6px 20px',
                  transform: 'rotate(2deg)',
                }}
              >
                ✦ WOW! ✦
              </span>
            </div>
          </div>
        </header>

        {/* Intro strip */}
        <div
          className="px-4 py-4 text-center comic-text"
          style={{
            backgroundColor: '#0057FF',
            borderBottom: '4px solid #1A1A1A',
            fontSize: 'clamp(12px, 3vw, 18px)',
            color: '#FFFEF0',
            textShadow: '2px 2px 0 #1A1A1A',
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 20%, transparent 20%)',
            backgroundSize: '10px 10px',
          }}
        >
          ★ POP ART · BOLD COLORS · STRONG LINES · ICONS DA CULTURA ★
        </div>

        {/* Video section */}
        <HeroVideo />

        {/* Divider */}
        <div
          style={{
            height: 8,
            backgroundImage: 'repeating-linear-gradient(90deg, #FF2D55 0px, #FF2D55 40px, #0057FF 40px, #0057FF 80px, #FFE800 80px, #FFE800 120px, #FF3EA5 120px, #FF3EA5 160px)',
            borderTop: '4px solid #1A1A1A',
            borderBottom: '4px solid #1A1A1A',
          }}
        />

        {/* Lichtenstein fact panel */}
        <section className="px-4 py-8">
          <div
            className="max-w-2xl mx-auto p-6"
            style={{
              backgroundColor: '#00E5FF',
              border: '6px solid #1A1A1A',
              boxShadow: '10px 10px 0 #1A1A1A',
              backgroundImage: 'radial-gradient(circle, rgba(0,87,255,0.2) 22%, transparent 22%)',
              backgroundSize: '12px 12px',
            }}
          >
            <div
              className="comic-text mb-3"
              style={{
                fontSize: 12,
                color: '#1A1A1A',
                backgroundColor: '#FFE800',
                border: '3px solid #1A1A1A',
                display: 'inline-block',
                padding: '2px 10px',
              }}
            >
              VOCÊ SABIA?
            </div>
            <p
              className="comic-text"
              style={{ fontSize: 'clamp(16px, 4vw, 28px)', color: '#1A1A1A', lineHeight: 1.3 }}
            >
              O Pop Art surgiu nos anos 50 como rebeldia contra arte elitista — celebrando cultura popular, marcas e quadrinhos como arte legítima!
            </p>
            <div className="mt-4 flex gap-3 flex-wrap">
              {['Andy Warhol', 'Roy Lichtenstein', 'Jasper Johns'].map((name) => (
                <span
                  key={name}
                  className="comic-text"
                  style={{
                    backgroundColor: '#FF2D55',
                    color: '#FFFEF0',
                    border: '3px solid #1A1A1A',
                    padding: '3px 12px',
                    fontSize: 12,
                    boxShadow: '3px 3px 0 #1A1A1A',
                  }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <WarholGallery />

        {/* Divider */}
        <div
          style={{
            height: 8,
            backgroundImage: 'repeating-linear-gradient(90deg, #FF3EA5 0px, #FF3EA5 40px, #FFE800 40px, #FFE800 80px, #0057FF 80px, #0057FF 120px, #FF2D55 120px, #FF2D55 160px)',
            borderTop: '4px solid #1A1A1A',
            borderBottom: '4px solid #1A1A1A',
          }}
        />

        {/* QR share section */}
        <QRSection url={SITE_URL} />

        {/* Footer */}
        <footer
          className="text-center py-6 px-4 comic-text"
          style={{
            backgroundColor: '#1A1A1A',
            color: '#FFE800',
            fontSize: 13,
            borderTop: '4px solid #FF2D55',
          }}
        >
          <div style={{ marginBottom: 4 }}>✦ POP ART EXPERIENCE ✦</div>
          <div style={{ color: '#FFFEF0', fontSize: 11, opacity: 0.6 }}>
            Powered by BOOM! &amp; POW! Studios
          </div>
        </footer>
      </div>
    </>
  );
}
