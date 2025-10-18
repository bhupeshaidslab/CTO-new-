# Aurora Studio experience shell

This project provides the global layout and motion scaffolding for an Aurora Studio themed React application. It showcases a sticky animated header, responsive navigation, smooth scrolling, and accessible page transitions built with React, React Router, Framer Motion, and Lenis.

## Highlights

- **Sticky global header** that animates subtly on scroll and keeps primary navigation within reach.
- **Responsive navigation drawer** that traps focus, supports keyboard interaction, and automatically closes on route change.
- **Skip to content support** with focus management to ensure keyboard and assistive technology users can bypass repeated UI.
- **Framer Motion route transitions** with reduced-motion fallbacks that respect user preferences.
- **Lenis-powered smooth scrolling** that pauses during overlays, resets on route changes, and gracefully disables when motion should be reduced.
- **Accessible content structure** including semantic headings, descriptive links, and forms with labels.

## Getting started

```bash
npm install
npm run dev
```

The application runs on [http://localhost:5173](http://localhost:5173) by default.

## Available scripts

- `npm run dev` – Start the development server with hot module replacement.
- `npm run build` – Type-check the project and create a production build.
- `npm run preview` – Preview the built application locally.

## Accessibility notes

- Route changes restore focus to the main content region.
- The skip link remains hidden until focused and works with or without smooth scrolling enabled.
- The mobile navigation drawer traps focus, closes with <kbd>Esc</kbd>, and prevents background scrolling while open.
- Motion effects disable automatically when `prefers-reduced-motion` is enabled.

## Project structure

```
src/
├── components/        # Global layout and navigation components
├── pages/             # Route-level content
├── providers/         # Context providers (Lenis smooth scrolling)
├── App.tsx            # Route definitions
└── main.tsx           # Application entry
```
