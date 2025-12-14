# Real Estate Map Viewer

A map-based real estate discovery tool built with Next.js and Leaflet. 
This project allows users to search for properties (Land, Plots, Flats, etc.) on an interactive map, filter by various criteria, and enquire about specific listings.

## Features

- **Interactive Map**: View properties pinned on a map (using `react-leaflet`).
- **Advanced Filtering**: Filter by property type, sale mode (Fresh/Resale), usage (Residential/Commercial), budget, and location.
- **Property Details**: Click on a property to see full details in a slide-out panel.
- **Enquiry System**: specialized modal for submitting property enquiries.
- **Responsive Design**: Works on desktop and mobile.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Map**: Leaflet / React-Leaflet
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

1. **Clone the repo**
   ```bash
   git clone <repo-url>
   cd real-estate-map-viewer
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or yarn / pnpm
   ```

3. **Run the dev server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view it.

## Notes

- The map components are dynamically imported to handle SSR compatibility with Leaflet.
- Mock data is currently served via internal API routes (`/api/properties`).

