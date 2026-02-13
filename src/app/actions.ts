'use server';

import { google } from 'googleapis';

// --- IMPORTANT ---
// 1. You need to enable the Google Photos Library API in your Google Cloud project.
// 2. You need to set up OAuth 2.0 credentials (client ID and client secret).
//    Store them securely as environment variables (e.g., in a .env.local file).
//    NEVER commit your credentials to version control.
// 3. You need to implement the OAuth 2.0 flow to get an access token for the user.
//    This typically involves redirecting the user to a consent screen.
//
// This is a placeholder for the user's access token.
// In a real application, you would get this from the user's session
// after they have completed the OAuth2 flow.
const OAUTH2_ACCESS_TOKEN = process.env.GOOGLE_PHOTOS_ACCESS_TOKEN || 'YOUR_ACCESS_TOKEN';

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET
);

// In a real app, you would set credentials on the client like this:
// oauth2Client.setCredentials({ access_token: OAUTH2_ACCESS_TOKEN });

const photoslibrary = google.photoslibrary({
  version: 'v1',
  auth: oauth2Client,
});

export async function fetchValentinePhotos() {
  // Check if a real access token is available.
  // The check is simple for this example.
  if (OAUTH2_ACCESS_TOKEN === 'YOUR_ACCESS_TOKEN') {
    console.warn("OAuth2 token not found. You need to implement the OAuth2 flow. Returning placeholder data.");
    // Returning placeholder data so the UI can be developed.
    return [
      { id: '1', baseUrl: 'https://picsum.photos/seed/travel1/400/300', filename: 'travel1.jpg', dataAiHint: 'couple travel' },
      { id: '2', baseUrl: 'https://picsum.photos/seed/people1/400/300', filename: 'people1.jpg', dataAiHint: 'happy couple' },
      { id: '3', baseUrl: 'https://picsum.photos/seed/travel2/400/300', filename: 'travel2.jpg', dataAiHint: 'beach vacation' },
      { id: '4', baseUrl: 'https://picsum.photos/seed/people2/400/300', filename: 'people2.jpg', dataAiHint: 'smiling couple' },
      { id: '5', baseUrl: 'https://picsum.photos/seed/travel3/400/300', filename: 'travel3.jpg', dataAiHint: 'mountain hike' },
      { id: '6', baseUrl: 'https://picsum.photos/seed/people3/400/300', filename: 'people3.jpg', dataAiHint: 'couple selfie' },
    ];
  }

  // Set the credentials for the API call.
  oauth2Client.setCredentials({ access_token: OAUTH2_ACCESS_TOKEN });
  
  try {
    const response = await photoslibrary.mediaItems.search({
      requestBody: {
        pageSize: 12, // Fetch up to 12 photos
        filters: {
          contentFilter: {
            includedContentCategories: ['PEOPLE', 'TRAVEL'],
          },
          // You could also filter by date to find recent photos, for example.
          // dateFilter: {
          //   ranges: [{
          //     startDate: { year: 2023, month: 1, day: 1 },
          //     endDate: { year: 2024, month: 2, day: 14 }
          //   }]
          // }
        },
      },
    });

    // The response contains a list of media items.
    // We only return what the frontend needs.
    return response.data.mediaItems?.map(item => ({
      id: item.id!,
      baseUrl: item.baseUrl!,
      filename: item.filename!,
    })) || [];
  } catch (error) {
    console.error('Error fetching Google Photos:', error);
    // It's better to return an empty array or handle the error gracefully
    // than to let the component crash.
    return [];
  }
}
