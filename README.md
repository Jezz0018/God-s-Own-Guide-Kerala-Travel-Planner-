# God's Own Guide - Smart Travel & Itinerary Planning System

A production-ready travel assistant that provides personalized destination recommendations, generates day-wise itineraries, and estimates trip budgets for Kerala tourism.

## Features
- **AI Recommendation Engine**: Hybrid model using KNN and Collaborative Filtering to suggest destinations.
- **Interactive Route Map**: Visualize your entire journey with Leaflet.js integration.
- **Granular Itinerary Generator**: Automatic day-wise schedule with hour-by-hour activities.
- **Tiered Recommendations**: Detailed lists of Hotels and Restaurants based on user priorities.
- **PDF Export**: Download your generated itineraries as professional PDFs.
- **Real-time Weather**: Integrated with OpenWeatherMap API with caching.

## Tech Stack
- **Frontend**: React.js (Vite), Tailwind CSS, Framer Motion, Leaflet.js.
- **Backend**: Node.js, Express.js, Prisma ORM, JWT.
- **ML Service**: Python Flask, Scikit-Learn, Pandas.
- **Database**: SQLite (Local development).

## Getting Started

### Installation & Setup

1. **Install Dependencies**:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   cd ../ml-service && pip install -r requirements.txt
   ```

2. **Initialize Database**:
   ```bash
   cd backend
   npx prisma migrate dev --name init
   npm run prisma:seed
   ```

3. **Start Services**:
   - **Backend**: `cd backend && npm start`
   - **ML Service**: `cd ml-service && python app.py`
   - **Frontend**: `cd frontend && npm run dev`

## API Documentation
Documentation is available at `http://localhost:5000/api-docs`.

## License
MIT
