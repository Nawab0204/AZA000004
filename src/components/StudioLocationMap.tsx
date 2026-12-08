import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import {
  fetchAzaPlaceOnce,
  GOOGLE_BUSINESS_PROFILE_URL,
  type AzaPlaceData,
} from '../utils/googlePlaceClient';

const BIRMINGHAM_CENTER = { lat: 52.4862, lng: -1.8904 };

interface StudioLocationMapProps {
  compact?: boolean;
}

const MapCanvasInner: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const placesLib = useMapsLibrary('places');
  const [placeData, setPlaceData] = useState<AzaPlaceData | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [cameraProps, setCameraProps] = useState({
    center: BIRMINGHAM_CENTER,
    zoom: 11,
  });

  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    void fetchAzaPlaceOnce(placesLib).then((resolved) => {
      if (cancelled || !resolved) return;
      setPlaceData(resolved);
      if (resolved.location) {
        setCameraProps({
          center: resolved.location,
          zoom: 14,
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const pinPosition = placeData?.location ?? BIRMINGHAM_CENTER;
  const placeTitle = placeData?.placeName || 'AZA Kitchens & Bedrooms — Birmingham';
  const placeAddress =
    placeData?.formattedAddress || 'Birmingham & West Midlands Service Area';
  const mapsUrl = placeData?.googleMapsUri || GOOGLE_BUSINESS_PROFILE_URL;

  return (
    <div className="bg-white border border-[#E5DFD7] rounded-2xl overflow-hidden shadow-xs">
      {/* Top Location Header */}
      <div className="px-5 sm:px-6 py-4 bg-[#FAF8F5] border-b border-[#E5DFD7] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-white border border-[#E5DFD7] flex items-center justify-center text-[#9A5B13] shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#1C1917]">{placeTitle}</p>
            <p className="text-xs text-[#57534E]">{placeAddress}</p>
          </div>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#1C1917] hover:bg-[#332E2A] text-white text-xs font-semibold rounded-lg transition-colors shrink-0 min-h-[38px]"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Get Directions</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Interactive Google Map Container with Explicit Height */}
      <div className={compact ? 'w-full h-[300px] sm:h-[340px]' : 'w-full h-[340px] sm:h-[400px]'}>
        <GoogleMap
          mapId="DEMO_MAP_ID"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          {...cameraProps}
          onCameraChanged={(ev) => setCameraProps(ev.detail)}
          gestureHandling="cooperative"
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl={true}
          className="w-full h-full"
        >
          <AdvancedMarker
            ref={markerRef}
            position={pinPosition}
            title={placeTitle}
            onClick={() => setInfoOpen((prev) => !prev)}
          >
            <Pin
              background="#9A5B13"
              borderColor="#1C1917"
              glyphColor="#FAF8F5"
              scale={1.15}
            />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={250}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 space-y-1.5 font-sans text-[#1C1917]">
                <p className="text-xs font-semibold leading-snug">{placeTitle}</p>
                <p className="text-[11px] text-[#57534E] leading-relaxed">{placeAddress}</p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9A5B13] hover:underline pt-0.5"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
    </div>
  );
};

const FallbackLocationCard: React.FC = () => (
  <div className="bg-white border border-[#E5DFD7] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
    <div className="flex items-start gap-3.5">
      <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#E5DFD7] flex items-center justify-center text-[#9A5B13] shrink-0">
        <MapPin className="w-5 h-5" />
      </div>
      <div className="space-y-1">
        <p className="text-base font-semibold text-[#1C1917]">
          AZA Kitchens &amp; Bedrooms — Birmingham Studio
        </p>
        <p className="text-sm text-[#57534E]">
          Serving Birmingham, Solihull, Sutton Coldfield, Coventry, Wolverhampton &amp; across the Midlands.
        </p>
      </div>
    </div>
    <a
      href={GOOGLE_BUSINESS_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1C1917] hover:bg-[#332E2A] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors shrink-0 min-h-[42px]"
    >
      <Navigation className="w-4 h-4" />
      <span>View Location on Google Maps</span>
      <ExternalLink className="w-3.5 h-3.5" />
    </a>
  </div>
);

export const StudioLocationMap: React.FC<StudioLocationMapProps> = ({ compact = false }) => {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim();

  if (!apiKey) {
    return <FallbackLocationCard />;
  }

  return (
    <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="GB">
      <MapCanvasInner compact={compact} />
    </APIProvider>
  );
};
