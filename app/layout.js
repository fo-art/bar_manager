import './globals.css'
import Providers from './components/Providers'
import PrefsBar from './components/PrefsBar'
import { SITE_URL } from '../lib/config'

const TITLE = 'Kakachin Gestion : application de gestion commerciale pour bars, boutiques et commerces au Cameroun'
const DESC = 'Kakachin Gestion est une application de gestion commerciale pour bars, boutiques, quincailleries et autres commerces : ventes, stock, caisse, ardoises et bénéfices. Pensée pour les petits commerces du Cameroun. Essai gratuit de 15 jours.'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s | Kakachin Gestion' },
  description: DESC,
  applicationName: 'Kakachin Gestion',
  keywords: ['gestion commerciale', 'application de gestion commerciale', 'gestion de bar', 'gestion de boutique', 'logiciel commerce Cameroun', 'gestion de stock', 'application quincaillerie', 'caisse commerce Douala'],
  openGraph: { title: TITLE, description: DESC, siteName: 'Kakachin Gestion', locale: 'fr_FR', type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Kakachin Gestion',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  inLanguage: ['fr', 'en'],
  description: DESC,
  url: SITE_URL,
  areaServed: 'CM',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <PrefsBar />
          {children}
        </Providers>
      </body>
    </html>
  )
}
