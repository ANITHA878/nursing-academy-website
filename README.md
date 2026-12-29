# ADR Academy Website

A responsive React + Tailwind CSS educational website for **ADR Academy** (*Learn Today... Grow Tomorrow...* • *Learn • Prepare • Excel*).

## Pages Included

1. **Home** (`/`)
2. **About Us** (`/about`)
3. **Courses & Services** (`/courses`)
4. **Saudi Prometric Coaching** (`/saudi-prometric-coaching`)
5. **CPD Hours** (`/cpd-hours`)
6. **TNCNE Hours** (`/tncne-hours`)
7. **Contact Us** (`/contact`)

## Tech Stack

- **Frontend:** React 18, Vite 6, React Router 6
- **Styling:** Tailwind CSS 3 with custom Royal Purple (`#35104F`), Dark Purple (`#210B32`), Gold (`#D5AD55`), White (`#FFFFFF`), and Soft Cream (`#FFF8EF`) palette
- **Icons:** Lucide React
- **Typography:** Playfair Display & Plus Jakarta Sans (Google Fonts)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Configuration Before Going Live

All contact details, phone numbers, WhatsApp link builders, and course copy live in [src/data/siteData.js](./src/data/siteData.js).

- **Email address:** Update `BRAND.email` (currently a placeholder `info@adracademy.in`) to your official academy inbox.
- **Google Maps location:** Replace the placeholder card in [src/components/MapPlaceholder.jsx](./src/components/MapPlaceholder.jsx) with your official Google Maps embed `<iframe>` and branch address.
- **Phone / WhatsApp:** Configured to `8939026538` (click-to-call & WhatsApp) and `0535323270` (click-to-call).
