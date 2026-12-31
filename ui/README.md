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

Tests are next to the code, in `*.test.ts`.

## Building

```bash
bun run build      # type-check + Vite build → dist/
bun run preview    # serve the dist/
```

## Environment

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
| `useQRGeneration` | QR code for the current settings |
| `useDebounce` | Generic debounce hook |
