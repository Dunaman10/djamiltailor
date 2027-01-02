import { BUSINESS } from "@/lib/business";

export interface GoogleReview {
  authorName: string;
  rating: number;
  relativeTime: string;
  text: string;
  authorUri?: string;
}

interface PlacesApiReview {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: {
    text?: string;
  };
  originalText?: {
    text?: string;
  };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
  };
}

interface PlacesApiResponse {
  reviews?: PlacesApiReview[];
}

export async function getGoogleReviews(): Promise<GoogleReview[]> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return [];
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${BUSINESS.placeId}?languageCode=id`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "reviews",
        },
        next: { revalidate: 86400 },
      },
    );

    if (!response.ok) {
      return [];
    }

    const data = (await response.json()) as PlacesApiResponse;
    const rawReviews = data.reviews ?? [];

    return rawReviews
      .filter((review) => (review.rating ?? 0) >= 4)
      .map((review) => ({
        authorName: review.authorAttribution?.displayName ?? "Pelanggan",
        rating: review.rating ?? 5,
        relativeTime: review.relativePublishTimeDescription ?? "",
        text: review.text?.text ?? review.originalText?.text ?? "",
        authorUri: review.authorAttribution?.uri,
      }))
      .filter((review) => review.text.trim().length > 0);
  } catch {
    return [];
  }
}
