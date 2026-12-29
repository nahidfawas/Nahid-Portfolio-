import { ImageResponse } from 'next/og';

export function socialImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#0b1020', color: '#ffffff', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 26, color: '#aab6cf' }}>
        <div style={{ display: 'flex', background: '#2506ad', padding: '10px 16px', borderRadius: 12, color: 'white' }}> &lt;/&gt; </div>
        Developer portfolio
      </div>
      <div style={{ display: 'flex', fontSize: 78, fontWeight: 700, marginTop: 34 }}>Nahid Ahmed</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 36, color: '#aab6cf', marginTop: 12 }}>
        <div style={{ width: 12, height: 12, borderRadius: 20, background: '#ff7b00' }}/> Full Stack Developer
      </div>
    </div>,
    { width: 1200, height: 630 }
  );
}
