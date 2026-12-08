import type { GoogleReviewItem } from '../types';

export const GOOGLE_BUSINESS_PROFILE_URL = 'https://share.google/fXCYULYnfRZOshs4C';
const BUSINESS_SEARCH_QUERY = 'AZA KITCHEN & BEDROOM Birmingham';

export interface AzaPlaceData {
  placeName: string;
  formattedAddress: string | null;
  location: { lat: number; lng: number } | null;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsUri: string;
  reviews: GoogleReviewItem[];
}

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? err.message : String(err ?? '');
  return /RESOURCE_EXHAUSTED|OVER_QUERY_LIMIT|quota|429/i.test(text);
}

let inFlightPlacePromise: Promise<AzaPlaceData | null> | null = null;

/**
 * Fetches AZA KITCHEN & BEDROOM via Google Maps Places API (New) at most once per browser
 * page session so GoogleReviewsSection and StudioLocationMap share a single API call
 * without duplicated quota spend or StrictMode retry loops.
 */
export function fetchAzaPlaceOnce(
  placesLib: google.maps.PlacesLibrary
): Promise<AzaPlaceData | null> {
  if (inFlightPlacePromise) {
    return inFlightPlacePromise;
  }

  inFlightPlacePromise = (async (): Promise<AzaPlaceData | null> => {
    try {
      const { places } = await placesLib.Place.searchByText({
        textQuery: BUSINESS_SEARCH_QUERY,
        fields: [
          'id',
          'displayName',
          'formattedAddress',
          'location',
          'rating',
          'userRatingCount',
          'reviews',
          'googleMapsURI',
        ],
        region: 'GB',
        maxResultCount: 3,
      });

      if (!places || places.length === 0) {
        return null;
      }

      const matchedPlace: google.maps.places.Place =
        places.find((p: google.maps.places.Place) =>
          (p.displayName || '').toLowerCase().includes('aza')
        ) ?? places[0];

      if (!matchedPlace.reviews || matchedPlace.reviews.length === 0) {
        try {
          await matchedPlace.fetchFields({
            fields: ['reviews', 'rating', 'userRatingCount', 'googleMapsURI', 'location', 'formattedAddress'],
          });
        } catch (nestedErr) {
          if (isQuotaError(nestedErr)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
        }
      }

      const loc = matchedPlace.location;
      const coords =
        loc && typeof loc.lat === 'function' && typeof loc.lng === 'function'
          ? { lat: loc.lat(), lng: loc.lng() }
          : null;

      const mappedReviews: GoogleReviewItem[] = (matchedPlace.reviews ?? []).map(
        (rev: google.maps.places.Review, idx: number) => ({
          id: `google-rev-${idx}-${rev.publishTime ? rev.publishTime.getTime() : idx}`,
          authorName: rev.authorAttribution?.displayName || 'Google Reviewer',
          authorUri: rev.authorAttribution?.uri || undefined,
          authorPhotoUri: rev.authorAttribution?.photoURI || undefined,
          rating: typeof rev.rating === 'number' ? rev.rating : 5,
          text: rev.text || rev.originalText || '',
          relativePublishTimeDescription: rev.relativePublishTimeDescription || undefined,
          publishTime: rev.publishTime ? rev.publishTime.toISOString() : undefined,
        })
      );

      return {
        placeName: matchedPlace.displayName || 'AZA KITCHEN & BEDROOM',
        formattedAddress: matchedPlace.formattedAddress || null,
        location: coords,
        rating: typeof matchedPlace.rating === 'number' ? matchedPlace.rating : null,
        userRatingCount:
          typeof matchedPlace.userRatingCount === 'number' ? matchedPlace.userRatingCount : null,
        googleMapsUri: matchedPlace.googleMapsURI || GOOGLE_BUSINESS_PROFILE_URL,
        reviews: mappedReviews,
      };
    } catch (err) {
      if (isQuotaError(err)) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      return null;
    }
  })();

  return inFlightPlacePromise;
}
