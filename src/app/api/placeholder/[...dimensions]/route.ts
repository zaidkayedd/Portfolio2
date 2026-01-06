import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { dimensions: string[] } }
) {
  const [width, height] = params.dimensions;
  
  // Create a beautiful SVG placeholder with gradient
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1e1b4b;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#0f172a;stop-opacity:1" />
        </linearGradient>
        <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:0.5" />
          <stop offset="100%" style="stop-color:#6366f1;stop-opacity:0.5" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Background -->
      <rect width="100%" height="100%" fill="url(#bg)"/>
      
      <!-- Accent overlay -->
      <rect width="100%" height="100%" fill="url(#accent)" opacity="0.2"/>
      
      <!-- Center icon/graphic -->
      <g transform="translate(${width/2}, ${height/2})">
        <rect x="-40" y="-40" width="80" height="80" rx="12" fill="url(#accent)" opacity="0.3" filter="url(#glow)"/>
        <rect x="-30" y="-30" width="60" height="60" rx="8" fill="none" stroke="url(#accent)" stroke-width="2" opacity="0.8"/>
        <text x="0" y="5" text-anchor="middle" fill="#8b5cf6" font-family="Arial, sans-serif" font-size="24" font-weight="bold">AC</text>
      </g>
      
      <!-- Dimensions text -->
      <text x="50%" y="${height - 20}" text-anchor="middle" fill="#8b5cf6" font-family="Arial, sans-serif" font-size="12" opacity="0.7">
        ${width} × ${height}
      </text>
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}