import axios from "axios"

// We're commenting out the Places API since we don't have the key
// const BASE_URL='https://places.googleapis.com/v1/places:searchText'

// const config={
//     headers:{
//         'Content-Type': 'application/json',
//         'X-Goog-Api-Key': import.meta.env.VITE_GOOGLE_PLACE_API_KEY,
//         'X-Goog-FieldMask': [
//             'places.photos',
//             'places.displayName',
//             'places.id'
//         ]
//     }
// }

// Mock function that returns placeholder data without calling the API
export const GetPlaceDetails = async (data) => {
  // Return mock data instead of making API call
  console.log("Using placeholder for:", data?.textQuery);
  return Promise.resolve({
    data: {
      places: [{
        photos: [{ name: 'placeholder' }],
        displayName: { text: data?.textQuery || "Place" },
        id: "placeholder-id"
      }]
    }
  });
}

// Use local placeholder image instead of Places API
export const PHOTO_REF_URL = '/placeholder.jpg'