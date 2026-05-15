'use client';

// Warhol-style 4-panel grid with color overlays
// Replace PHOTOS array with your actual image paths when ready

const WARHOL_COLORS = [
  { bg: '#FF2D55', filter: 'sepia(1) saturate(4) hue-rotate(300deg)' },
  { bg: '#0057FF', filter: 'sepia(1) saturate(4) hue-rotate(180deg)' },
  { bg: '#00E5FF', filter: 'sepia(1) saturate(4) hue-rotate(150deg)' },
  { bg: '#FF3EA5', filter: 'sepia(1) saturate(4) hue-rotate(270deg)' },
];

// Replace with your actual photo paths: '/photos/photo1.jpg', etc.
const PHOTOS = [null, null, null, null];

function PhotoCell({ index }: { index: number }) {
  const color = WARHOL_COLORS[index % 4];
  const photo = PHOTOS[index];

  return (
    <div
      className="relative aspect-square overflow-hidden halftone"
      style={{
        border: '4px solid #1A1A1A',
        backgroundColor: color.bg,
      }}
    >
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photo}
          alt={`Pop art ${index + 1}`}
          className="w-full h-full object-cover mix-blend-luminosity"
          style={{ filter: color.filter }}
        />
      ) : (
        /* Placeholder */
        <div
          className="w-full h-full flex flex-col items-center justify-center"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.25) 22%, transparent 22%)',
            backgroundSize: '12px 12px',
          }}
        >
          <span style={{ fontSize: 40 }}>🎨</span>
          <span
            className="comic-text mt-2"
            style={{ fontSize: 10, color: '#FFFEF0', textShadow: '1px 1px 0 #1A1A1A' }}
          >
            FOTO {index + 1}
          </span>
        </div>
      )}

      {/* Color number badge */}
      <div
        className="absolute top-2 right-2 comic-text"
        style={{
          backgroundColor: '#FFE800',
          border: '2px solid #1A1A1A',
          width: 24,
          height: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          color: '#1A1A1A',
          fontWeight: 900,
        }}
      >
        {index + 1}
      </div>
    </div>
  );
}

export default function WarholGallery() {
  return (
    <section className="px-4 py-8">
      {/* Section label */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="comic-text px-4 py-2"
          style={{
            backgroundColor: '#FFE800',
            border: '4px solid #1A1A1A',
            boxShadow: '4px 4px 0 #1A1A1A',
            fontSize: 22,
            color: '#1A1A1A',
            transform: 'rotate(1deg)',
          }}
        >
          🎨 GALERIA WARHOL
        </div>
      </div>

      {/* 2x2 Warhol grid */}
      <div
        className="w-full max-w-2xl mx-auto grid grid-cols-2"
        style={{
          border: '6px solid #1A1A1A',
          boxShadow: '10px 10px 0 #1A1A1A',
          gap: 0,
        }}
      >
        {[0, 1, 2, 3].map((i) => (
          <PhotoCell key={i} index={i} />
        ))}
      </div>

      {/* Caption */}
      <p
        className="comic-text text-center mt-4"
        style={{ fontSize: 12, color: '#1A1A1A', opacity: 0.7 }}
      >
        Inspirado em Andy Warhol · 4 cores · 4 perspectivas
      </p>
    </section>
  );
}
