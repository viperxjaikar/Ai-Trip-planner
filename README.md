# Full-Stack Trip Planner Web App

A full-stack web application that generates personalized travel itineraries using AI, integrating external APIs for real-time place data and persistent user trip management.

---

## 🚀 What This Actually Solves

Trip planning is:
- Time-consuming  
- Fragmented across multiple platforms  
- Not personalized  

This system provides:
- AI-generated travel itineraries  
- Centralized trip management  
- Real-time place and hotel information  

---

## ⚙️ Core Features

### AI-Based Itinerary Generation
- Generates personalized travel plans using Google Generative AI  
- Includes places, hotels, and daily schedules  

### Real-Time Place Data
- Fetches detailed place and hotel information  
- Includes images, ratings, and location data  

### User Authentication
- Google OAuth-based login  
- Secure user session management  

### Trip Management
- Create, view, and manage trips  
- Persistent storage using Firebase Firestore  

### Responsive UI
- Built with React and TailwindCSS  
- Works across desktop and mobile devices  

---

## 🏗️ System Flow

User Input → AI Generation → Places API Data → UI Rendering → Firestore Storage

---

## 📁 Project Structure

ai-trip-planner-main/  
├── public/                # Static assets  
├── src/                   # React source code  
│   ├── components/        # Reusable UI components  
│   ├── pages/             # Application pages  
│   ├── services/          # API calls (AI + Places)  
│   ├── firebase/          # Firebase config and auth  
│   └── App.jsx            # Main app logic  
│
├── .env                   # API keys (not committed)  
├── index.html             # Entry HTML  
├── package.json           # Dependencies  
├── tailwind.config.js     # Styling config  
├── vite.config.js         # Build config  
└── vercel.json            # Deployment config  

---

## 🛠️ Tech Stack

Frontend:
- React  
- TailwindCSS  
- Axios  

Backend / Services:
- Google Generative AI API  
- Google Places API  
- Firebase Firestore  
- Firebase Authentication  

---

## 🚀 Setup

# Install dependencies  
npm install  

# Start development server  
npm run dev  

---

## 🔑 Prerequisites

- Node.js & npm  
- Firebase project (Firestore + Authentication enabled)  
- Google Generative AI API key  
- Google Places API key  

---

## 🧪 How to Test

- Sign in using Google OAuth  
- Create a trip with user inputs  
- Verify:
  - AI-generated itinerary  
  - Place details and images  
  - Trip saved in Firestore  

---

## ⚠️ Limitations

- Dependent on external APIs (latency + quota limits)  
- No backend control (relies on Firebase services)  
- AI responses may vary or lack consistency  
- Limited offline support  

---

## 💡 Future Improvements

- Add custom backend for better control  
- Cache API responses for performance  
- Add collaborative trip planning  
- Improve itinerary refinement with user feedback  
- Add cost optimization and route planning  

---

## 📌 Why This Project Matters

This project demonstrates:
- Full-stack application development  
- API integration with AI services  
- Authentication and cloud data storage  
- Building scalable frontend systems  

---

## 👤 Author

Jaikar Ramu  
https://github.com/viperxjaikar  

---

## ⭐ Star if useful
