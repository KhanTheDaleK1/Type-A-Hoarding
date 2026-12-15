# Type-A Hoarding

**Type-A Hoarding** is an elite, private, offline-first personal collection management archive designed for hardcore collectors, media hoarders, and organizers. Built with React, TypeScript, Vite, Tailwind CSS, and Dexie (IndexedDB), it provides lightning-fast local storage with private GitHub backup and sync capabilities.

## Key Features

- **Multi-Category Collections**: Organize Books, Movies, Music, Video Games, Board Games, and custom collector categories with user-defined custom fields.
- **AI-Powered Visual Recognition**: Snap or upload a photo of any item to automatically identify it and extract rich metadata using Google Gemini AI.
- **Barcode & QR Scanning**: Instantly lookup books via ISBN barcodes or scan quick response codes for rapid inventory intake.
- **The Spinning Wheel**: Can't decide what to read, watch, or play next? Spin the custom animated wheel to randomly select your next uncompleted item.
- **Series Detection & Goodreads Import**: Automatically group book series and seamlessly import Goodreads library CSVs.
- **Private Cloud Storage**: Securely push and pull encrypted backups to your private GitHub repository.
- **Offline-First & PWA**: Fully functional offline with IndexedDB persistence and Progressive Web App support.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide React, React Router
- **Database**: Dexie.js (IndexedDB wrapper)
- **Scanning**: html5-qrcode, qrcode.react
- **Build Tool**: Vite & TypeScript compiler

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/KhanTheDaleK1/Type-A-Hoarding.git
   cd Type-A-Hoarding
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```
