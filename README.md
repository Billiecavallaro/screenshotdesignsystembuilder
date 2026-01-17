# Design System Builder

A modern web application that allows users to upload a screenshot and automatically extract a complete design system from it.

## Features

- **Screenshot Upload**: Drag and drop or click to upload screenshots
- **Color Extraction**: Automatically identifies primary, secondary, accent, and neutral colors
- **Typography Detection**: Extracts font families, sizes, weights, and line heights
- **Component Detection**: Detects buttons, inputs, cards, modals, and other UI elements with visual highlighting
- **Spacing & Layout**: Maps out margins, paddings, and grid structure
- **Code Export**: Generates ready-to-use CSS, Tailwind, React components, JSON, and SCSS tokens
- **Interactive Highlighting**: Click components in the sidebar to see them highlighted on the uploaded image
- **Beautiful UI**: Inspired by modern design systems with a clean, intuitive interface

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. **Clear browser cache** (if seeing old content):
   - **Chrome/Edge**: Press `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows) for hard refresh
   - **Safari**: Press `Cmd+Option+R` for hard refresh
   - Or clear browser cache in settings

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

> **Note**: If you're still seeing old content, try:
> - Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
> - Clear browser cache completely
> - Use an incognito/private window
> - Restart the dev server

## Tech Stack

- **HTML5/CSS3/JavaScript** - Pure client-side implementation
- **Canvas API** - Image processing and analysis
- **Edge Detection** - Component detection algorithms

## Project Structure

```
├── index.html           # Main application file
├── package.json         # Dependencies (for future enhancements)
├── README.md           # This file
└── .gitignore          # Git ignore rules
```

## Usage

1. **Upload a Screenshot**: Drag and drop or click to upload a screenshot
2. **Automatic Analysis**: The system analyzes the image and extracts:
   - Colors (primary, secondary, accent, neutral)
   - Typography (fonts, sizes, weights)
   - Components (buttons, inputs, cards, modals)
   - Spacing (margins, paddings, scale)
3. **Verify Detection**: Click on any component in the sidebar to see it highlighted on the image
4. **Download Design System**: Click "Download Design System" to get:
   - `design-tokens.json` - JSON format design tokens
   - `design-tokens.scss` - SCSS variables
   - `tailwind.config.js` - Tailwind configuration
   - `design-system.css` - CSS custom properties
   - `components.jsx` - React component examples
   - `README.md` - Documentation

## Running Locally

### Option 1: Simple HTTP Server
```bash
# Using Python
python3 -m http.server 8000

# Then open http://localhost:8000/index.html
```

### Option 2: Using Node.js
```bash
npx http-server -p 8000
```

### Option 3: Open Directly
Simply open `index.html` in your browser (some features may be limited due to CORS)

## Deployment

This is a static site that can be deployed to:
- **GitHub Pages**
- **Netlify**
- **Vercel**
- **Any static hosting service**

## Future Enhancements

- Integration with OCR APIs for better typography detection
- Machine learning models for improved component detection
- Support for multiple screenshot uploads
- Real-time collaboration features
- Export to Figma/Sketch plugins

