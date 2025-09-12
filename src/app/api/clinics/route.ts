
import { NextResponse } from 'next/server';

// Mock data for clinics in Kerala
const clinics = [
  { id: 1, name: 'General Hospital, Ernakulam', lat: 9.9816, lng: 76.2999, hotspotScore: 0.8 },
  { id: 2, name: 'Medical College, Thiruvananthapuram', lat: 8.5241, lng: 76.9366, hotspotScore: 0.9 },
  { id: 3, name: 'Aster Medcity, Kochi', lat: 10.059, lng: 76.319, hotspotScore: 0.7 },
  { id: 4, name: 'MIMS, Kozhikode', lat: 11.2588, lng: 75.7804, hotspotScore: 0.85 },
  { id: 5, name: 'Lakeshore Hospital, Kochi', lat: 9.9312, lng: 76.2673, hotspotScore: 0.6 },
  { id: 6, name: 'Govt. Taluk Hospital, Perumbavoor', lat: 10.111, lng: 76.482, hotspotScore: 0.95 },
  { id: 7, name: 'Community Health Centre, Adimali', lat: 10.0165, lng: 76.9616, hotspotScore: 0.7 },
  { id: 8, name: 'Primary Health Centre, Munnar', lat: 10.0889, lng: 77.0595, hotspotScore: 0.6 },
  { id: 9, name: 'District Hospital, Palakkad', lat: 10.7867, lng: 76.6548, hotspotScore: 0.75 },
  { id: 10, name: 'Amrita Hospital, Kochi', lat: 10.027, lng: 76.321, hotspotScore: 0.9 },
  { id: 11, name: 'Vimala Hospital, Kottayam', lat: 9.5916, lng: 76.5222, hotspotScore: 0.5 },
  { id: 12, name: 'District Hospital, Kannur', lat: 11.8745, lng: 75.3704, hotspotScore: 0.65 },
];

export async function GET() {
  // In a real app, you'd fetch this from a database
  return NextResponse.json(clinics);
}
