'use client';

import { QRCodeSVG } from 'qrcode.react';

interface QRSectionProps {
  url: string;
}

export default function QRSection({ url }: QRSectionProps) {
  return (
    <section className="px-4 py-8 flex flex-col items-center">
      <div
        className="comic-text mb-6 px-4 py-2"
        style={{
          backgroundColor: '#0057FF',
          border: '4px solid #1A1A1A',
          boxShadow: '4px 4px 0 #1A1A1A',
          fontSize: 22,
          color: '#FFE800',
          transform: 'rotate(-1deg)',
        }}
      >
        📱 COMPARTILHE
      </div>

      <div
        className="p-6 flex flex-col items-center gap-4"
        style={{
          backgroundColor: '#FFFEF0',
          border: '6px solid #1A1A1A',
          boxShadow: '10px 10px 0 #1A1A1A',
        }}
      >
        {/* QR Code with pop art frame */}
        <div
          className="p-3"
          style={{
            border: '4px solid #FF2D55',
            backgroundColor: '#FFFEF0',
          }}
        >
          <QRCodeSVG
            value={url}
            size={180}
            fgColor="#1A1A1A"
            bgColor="#FFFEF0"
            level="H"
            marginSize={1}
          />
        </div>

        <div className="comic-text text-center" style={{ fontSize: 14, color: '#1A1A1A' }}>
          Mostre pra galera!
        </div>

        <div
          className="comic-text px-3 py-1"
          style={{
            backgroundColor: '#FFE800',
            border: '2px solid #1A1A1A',
            fontSize: 11,
            color: '#1A1A1A',
            wordBreak: 'break-all',
            maxWidth: 200,
            textAlign: 'center',
          }}
        >
          {url}
        </div>
      </div>
    </section>
  );
}
