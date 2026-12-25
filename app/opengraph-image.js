import { ImageResponse } from 'next/og'

export const alt = 'Kakachin Gestion : gestion de bars, boutiques et commerces'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#16a34a', color: '#fff', padding: 60 }}>
        <div style={{ fontSize: 88, fontWeight: 700 }}>Kakachin Gestion</div>
        <div style={{ fontSize: 40, marginTop: 24, textAlign: 'center' }}>Gérez votre bar, boutique ou commerce sans pertes</div>
        <div style={{ fontSize: 30, marginTop: 24, opacity: 0.9 }}>Ventes · Stock · Caisse · Bénéfices | Cameroun</div>
      </div>
    ),
    { ...size }
  )
}
