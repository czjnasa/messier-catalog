# Messier Catalog

A comprehensive web application showcasing all 110 Messier objects, cataloged by Charles Messier. Built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- **Interactive Gallery**: Browse all Messier objects in a beautiful grid layout
- **Real-time Search**: Search by name, type, constellation, or NGC number
- **Advanced Filtering**: Filter by object type, season, and difficulty level
- **Detailed Information**: Each object page includes:
  - High-resolution images from NASA (APOD)
  - Astronomical data (RA, Dec, magnitude, distance, size)
  - Observation guide and difficulty rating
  - Historical discovery information
- **Observation Guide**: Tips for beginners and best observation seasons
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode**: Built-in dark mode support

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm, yarn, pnpm, or bun

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Building for Production

```bash
npm run build
npm start
```

## Deployment on Vercel

This project is configured for easy deployment on Vercel:

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/new)
3. Import your repository
4. Vercel will automatically detect the Next.js configuration
5. Click "Deploy"

Or deploy using the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Project Structure

```
messier-catalog/
├── src/
│   ├── app/
│   │   ├── objects/[id]/    # Dynamic routes for individual objects
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx        # Home page with gallery
│   ├── data/
│   │   └── messier-objects.ts  # Messier object data
│   └── types/
│       └── messier.ts       # TypeScript type definitions
├── public/                 # Static assets
├── package.json
└── tsconfig.json
```

## Adding More Objects

To add more Messier objects, edit `src/data/messier-objects.ts`. Each object should include:

```typescript
{
  id: number,              // Messier number (1-110)
  ngc: string,             // NGC designation
  name: string,            // Common name
  type: MessierType,       // Object type
  constellation: Constellation,
  rightAscension: string,   // RA coordinates
  declination: string,      // Dec coordinates
  magnitude: number,        // Apparent magnitude
  distance: string,        // Distance from Earth
  size: string,           // Angular size
  season: Season,          // Best observation season
  discoveryYear: number | string,
  description: string,
  bestObservationConditions: string,
  difficulty: number,      // 1-10 scale
  imageUrl?: string        // NASA APOD image URL
}
```

## Image Sources

Images are sourced from NASA's Astronomy Picture of the Day (APOD) archive. All images are in the public domain and may be used freely.

## Technologies

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS 4**: Utility-first CSS framework
- **React 19**: Latest React features

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
