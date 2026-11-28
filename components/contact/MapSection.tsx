'use client'

import { useLoadScript, GoogleMap, Marker } from '@react-google-maps/api'
import { useMemo } from 'react'

const libraries: 'places'[] = ['places']

const mapContainerStyle = {
  width: '100%',
  height: '100%',
}

const defaultCenter = {
  lat: 13.037854,
  lng: 77.566152,
}

const lightMapStyles = [
  { elementType: 'geometry', stylers: [{ color: '#f3f1ec' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#5c6570' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#f3f1ec' }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#e8e4db' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#dfece8' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#d9d3c8' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c9d9e0' }] },
]

const MAPS_QUERY =
  'https://www.google.com/maps?q=6th+Cross+RMV+2nd+Stage+Puttaiah+Compound+Bangalore+560094&output=embed'

function MapFallback({ message }: { message?: string }) {
  return (
    <section className="h-96 bg-mist border-y border-ink/10 relative">
      <iframe
        src={MAPS_QUERY}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Shifa Digital Solution office location"
      />
      {message && (
        <div className="absolute bottom-3 left-3 right-3 md:left-auto md:right-6 md:max-w-sm bg-white/95 border border-ink/10 px-4 py-2 text-sm text-ink-mute">
          {message}
        </div>
      )}
    </section>
  )
}

export default function MapSection() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: apiKey,
    libraries,
  })

  const center = useMemo(() => defaultCenter, [])

  if (!apiKey) {
    return <MapFallback />
  }

  if (loadError) {
    return <MapFallback message="Map SDK unavailable — showing Google Maps embed instead." />
  }

  if (!isLoaded) {
    return (
      <section className="h-96 bg-mist border-y border-ink/10 flex items-center justify-center">
        <div className="text-ink-mute">Loading map...</div>
      </section>
    )
  }

  return (
    <section className="h-96 bg-mist border-y border-ink/10">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={15}
        center={center}
        options={{
          styles: lightMapStyles,
          disableDefaultUI: false,
          zoomControl: true,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        }}
      >
        <Marker position={center} />
      </GoogleMap>
    </section>
  )
}
