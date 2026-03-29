# ShadowMine — Demo Frontend

Single-page React/Vite demo UI for the ShadowMine hackathon presentation.

## Quick start

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173

## Build for static hosting

```bash
npm run build
# output in frontend/dist/
```

## Stack

- React 18 + Vite 5
- Zero external UI dependencies
- All styles inline / CSS variables
- Google Fonts (Inter + JetBrains Mono) — loaded from CDN in index.html

## PNG placeholders

Three placeholder slots are intentionally left in the UI:

| Panel | Slot description |
|---|---|
| Supplier | `PNG placeholder — mineral asset visual` |
| Buyer | `PNG placeholder — industrial demand visual` |
| Public Chain | `PNG placeholder — public attestation visual` |

To swap in a real image, replace the `<PngPlaceholder />` component in `src/App.jsx`
with a standard `<img src="..." />` tag.
