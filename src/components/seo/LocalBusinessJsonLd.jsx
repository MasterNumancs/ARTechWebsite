import { useEffect } from 'react'

const SCRIPT_ID = 'local-business-jsonld'

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'AR Tech Solution',
  description:
    'AR Tech Solution provides CCTV camera installation, security systems, networking solutions, Wi-Fi setup, access control, biometric systems, and IT support services in Lahore.',
  url: 'https://www.artechsolutionpk.com/',
  telephone: '+92-318-4018083',
  email: 'artechsolution313@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Aljanat Mall, 2nd Floor, Jora Pull, Zarrar Shaheed Road',
    addressLocality: 'Lahore',
    addressRegion: 'Punjab',
    postalCode: '54810',
    addressCountry: 'PK',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 31.5484,
    longitude: 74.4054,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  areaServed: [
    'Lahore',
    'DHA Lahore',
    'Johar Town',
    'Model Town',
    'Gulberg',
    'Bahria Town',
    'Wapda Town',
    'Valencia Town',
    'Faisal Town',
    'Askari',
    'Lahore Cantt',
    'Garden Town',
    'Township',
    'Allama Iqbal Town',
    'Raiwind Road',
    'Thokar Niaz Baig',
    'Paragon City',
    'Bedian Road',
    'Zarrar Shaheed Road',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'CCTV, Security, Networking and IT Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'CCTV Camera Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'IP Camera Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Analog CCTV Camera Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'DVR Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'NVR Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Security System Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wi-Fi Installation and Setup' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Networking Services' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Structured Cabling' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Access Control Systems' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Biometric Security Systems' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'IT Support' } },
    ],
  },
  sameAs: [
    'https://www.facebook.com/profile.php?id=61559193983027',
    'https://www.instagram.com/artechsolutionpk',
    'https://maps.app.goo.gl/wUBgaQPHCXXvPDTT6',
  ],
}

export default function LocalBusinessJsonLd() {
  useEffect(() => {
    const existing = document.getElementById(SCRIPT_ID)
    if (existing) existing.remove()

    const script = document.createElement('script')
    script.id = SCRIPT_ID
    script.type = 'application/ld+json'
    script.text = JSON.stringify(localBusinessSchema)
    document.head.appendChild(script)

    return () => {
      document.getElementById(SCRIPT_ID)?.remove()
    }
  }, [])

  return null
}
