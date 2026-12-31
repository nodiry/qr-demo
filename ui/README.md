# QR Studio — Frontend

React + Vite SPA for the QR Studio QR code generator.

## Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v3 + shadcn/ui primitives
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Testing:** Vitest + Testing Library + jsdom

## Running

```bash
bun install
cp .env.example .env
bun run dev        # http://localhost:5173
```

## Testing

```bash
bun test           # run tests once
bun run test:watch # watch mode
bun run test:coverage
```

15 tests across:
- `src/lib/utils.test.ts` — utility functions
- `src/lib/api.test.ts` — API layer with fetch mocking
- `src/hooks/useDebounce.test.ts` — hook with fake timers

## Building

```bash
bun run build      # type-check + Vite build → dist/
bun run preview    # serve the dist/
```

## Environment

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:3001` | Backend base URL |

The name, logo and link settings are in the [main README](../README.md#environment-variables).

## Component overview

| Component | Purpose |
|---|---|
| `QRGenerator` | Root layout, input, config state |
| `QRPreview` | SVG display, download/copy/share actions |
| `CustomizationPanel` | 4-tab settings panel |
| `ColorPicker` | Hex colors + gradient builder |
| `DotStylePicker` | Visual style selector for dots and corners |
| `LogoUpload` | Drag-and-drop logo with size controls |
| `useQRGeneration` | Debounced API call + loading/error state |
| `useDebounce` | Generic debounce hook |
