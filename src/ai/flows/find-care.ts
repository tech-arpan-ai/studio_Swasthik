
'use server';

/**
 * @fileOverview An AI flow for finding care centers based on a location query.
 *
 * - findCare - Geocodes a location query and finds nearby clinics.
 * - FindCareInput - The input type for the findCare function.
 * - FindCareOutput - The return type for the findCare function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Mock clinic data - in a real app, this would come from a database.
const clinics = [
    { id: 1, name: 'General Hospital, Ernakulam', lat: 9.9816, lng: 76.2999, hotspotScore: 0.8, image: 'https://picsum.photos/seed/clinic1/200/150' },
    { id: 2, name: 'Medical College, Thiruvananthapuram', lat: 8.5241, lng: 76.9366, hotspotScore: 0.9, image: 'https://picsum.photos/seed/clinic2/200/150' },
    { id: 3, name: 'Aster Medcity, Kochi', lat: 10.059, lng: 76.319, hotspotScore: 0.7, image: 'https://picsum.photos/seed/clinic3/200/150' },
    { id: 4, name: 'MIMS, Kozhikode', lat: 11.2588, lng: 75.7804, hotspotScore: 0.85, image: 'https://picsum.photos/seed/clinic4/200/150' },
    { id: 5, name: 'Lakeshore Hospital, Kochi', lat: 9.9312, lng: 76.2673, hotspotScore: 0.6, image: 'https://picsum.photos/seed/clinic5/200/150' },
    { id: 6, name: 'Govt. Taluk Hospital, Perumbavoor', lat: 10.111, lng: 76.482, hotspotScore: 0.95, image: 'https://picsum.photos/seed/clinic6/200/150' },
    { id: 7, name: 'Community Health Centre, Adimali', lat: 10.0165, lng: 76.9616, hotspotScore: 0.7, image: 'https://picsum.photos/seed/clinic7/200/150' },
    { id: 8, name: 'Primary Health Centre, Munnar', lat: 10.0889, lng: 77.0595, hotspotScore: 0.6, image: 'https://picsum.photos/seed/clinic8/200/150' },
    { id: 9, name: 'District Hospital, Palakkad', lat: 10.7867, lng: 76.6548, hotspotScore: 0.75, image: 'https://picsum.photos/seed/clinic9/200/150' },
    { id: 10, name: 'Amrita Hospital, Kochi', lat: 10.027, lng: 76.321, hotspotScore: 0.9, image: 'https://picsum.photos/seed/clinic10/200/150' },
    { id: 11, name: 'Vimala Hospital, Kottayam', lat: 9.5916, lng: 76.5222, hotspotScore: 0.5, image: 'https://picsum.photos/seed/clinic11/200/150' },
    { id: 12, name: 'District Hospital, Kannur', lat: 11.8745, lng: 75.3704, hotspotScore: 0.65, image: 'https://picsum.photos/seed/clinic12/200/150' },
];
export type Clinic = typeof clinics[0];

const FindCareInputSchema = z.object({
  query: z.string().describe('The user\'s search query for a location (e.g., a city, PIN code, or address).'),
});
export type FindCareInput = z.infer<typeof FindCareInputSchema>;

const GeocodeOutputSchema = z.object({
    lat: z.number().describe("The latitude of the location."),
    lng: z.number().describe("The longitude of the location."),
});

const FindCareOutputSchema = z.object({
  searchCenter: GeocodeOutputSchema.describe("The geocoded center of the search query."),
  clinics: z.array(z.object({
    id: z.number(),
    name: z.string(),
    lat: z.number(),
    lng: z.number(),
    hotspotScore: z.number(),
    image: z.string(),
  })).describe("A list of clinics found near the location, sorted by relevance and hotspot score.")
});
export type FindCareOutput = z.infer<typeof FindCareOutputSchema>;


export async function findCare(input: FindCareInput): Promise<FindCareOutput> {
  return findCareFlow(input);
}


// A simple haversine distance function to find distance between two points on Earth
function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371; // Radius of Earth in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}


const geocodePrompt = ai.definePrompt({
    name: 'geocodePrompt',
    input: { schema: z.object({ query: z.string() }) },
    output: { schema: GeocodeOutputSchema },
    prompt: `You are a geocoding expert. Convert the following user query into a latitude and longitude.
    User Query: {{{query}}}
    
    Return only the latitude and longitude in the specified JSON format. Assume locations are within India if not specified.
    `,
});


const findCareFlow = ai.defineFlow(
  {
    name: 'findCareFlow',
    inputSchema: FindCareInputSchema,
    outputSchema: FindCareOutputSchema,
  },
  async (input) => {
    // 1. Geocode the user's query to get a lat/lng center point.
    const { output: geocodedCenter } = await geocodePrompt({ query: input.query });
    
    if (!geocodedCenter) {
      throw new Error("Could not determine location from the provided query.");
    }
    
    const { lat, lng } = geocodedCenter;

    // 2. Find nearby clinics from the database/mock data.
    // Here we'll filter clinics within a ~20km radius and sort them.
    const nearbyClinics = clinics
      .map(clinic => ({
        ...clinic,
        distance: haversineDistance(lat, lng, clinic.lat, clinic.lng),
      }))
      .filter(clinic => clinic.distance < 20) // 20km radius for a more local search
      .sort((a, b) => {
        // Sort primarily by hotspot score (desc), and secondarily by distance (asc)
        if (b.hotspotScore !== a.hotspotScore) {
          return b.hotspotScore - a.hotspotScore;
        }
        return a.distance - b.distance;
      });

    return {
      searchCenter: { lat, lng },
      clinics: nearbyClinics,
    };
  }
);
