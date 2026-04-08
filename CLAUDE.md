# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands
- **Install dependencies**: `npm install`
- **Run development server**: `npm run dev`
- **Build project**: `npm run build`
- **Start production server**: `npm run start`
- **Lint code**: `npm run lint`

## Architecture & Structure
The project is a luxury e-commerce platform built with **Next.js (App Router)** and **Tailwind CSS**, utilizing a dark-themed, premium editorial aesthetic.

### Core Structure
- `src/app/`: Contains the main routing logic and pages.
  - `/`: Homepage (Hero video/images, brand ethos)
  - `/collections`: Product Listing Page (PLP)
  - `/collections/[slug]`: Product Detail Page (PDP)
  - `/bespoke`: Consultation booking flow for the London atelier
  - `/lookbook`: Seasonal editorial spreads
- `src/components/`: Shared UI components (e.g., `Nav.tsx`, `Footer.tsx`)
- `public/`: Static assets and images

### Key Design Principles
- **Restraint & Minimalism**: Avoids noise (no banners or pop-ups).
- **Editorial Focus**: Uses oversized imagery and high-contrast typography (Cormorant Garamond for display, Inter for UI).
- **Premium Experience**: Prioritizes performance and a "considered, unhurried" user interaction flow.

### Visual Tokens (Tailwind/CSS)
- **Backgrounds**: Primary `#0E0E0E`, Secondary `#1A1A1A`
- **Text**: Primary `#F5F0E8`, Secondary `#9E9A94`
- **Accent**: Gold `#C9A96E` (used for CTAs and highlights)
