# CLAUDE.md — Price-Weight Calculator App

## Project Overview

A single-page React Native (Expo) app that calculates a proportional price for any target weight, given a known price-for-weight ratio.

**Use case:** "If X kg costs ₹P, what does M kg cost?"

---

## Tech Stack

- **Framework:** React Native (Expo SDK — latest stable)
- **Language:** JavaScript (ES2022+)
- **Build type:** Expo Development Build
- **Third-party libraries:** None — only React Native core + Expo SDK built-ins
- **State management:** React built-in (`useState`, `useCallback`)

---

## File Structure

```
/
├── app/
│   └── index.jsx          # Single screen — all UI and logic lives here
├── assets/
│   └── icon.png
├── app.json               # Expo config
├── package.json
└── CLAUDE.md              # This file
```

---

## Core Logic

The calculator uses simple proportional arithmetic:

```
resultPrice = (knownPrice / knownWeight) * targetWeight
```

All three input fields are floating-point numbers. Validation ensures no field is zero or empty before computing.

---

## Screen: Price-Weight Calculator (`app/index.jsx`)

### Inputs

| Field | Label | Unit | Notes |
|---|---|---|---|
| `knownPrice` | Price (P) | currency (e.g. ₹) | Price you already know |
| `knownWeight` | Weight (X) | weight unit (e.g. kg) | Weight corresponding to P |
| `targetWeight` | Target Weight (M) | same unit as X | Weight you want to price |

### Output

- **Calculated Price (Y):** displayed prominently once all inputs are valid
- Formatted to 2 decimal places
- Updates reactively as user types (no submit button needed, though a "Calculate" button is also present for clarity)

### UX Details

- Numeric keyboard (`keyboardType="decimal-pad"`) on all inputs
- Inline validation messages (red hint text) for empty/zero values
- "Clear / Reset" button to wipe all fields
- Currency and weight unit labels are configurable via constants at the top of the file

---

## Constants (top of `index.jsx`)

```js
const CURRENCY_SYMBOL = '₹';   // Change to '$', '€', etc.
const WEIGHT_UNIT     = 'kg';  // Change to 'g', 'lb', 'oz', etc.
```

---

## Styling

- Uses `StyleSheet.create` — no external styling libraries
- Dark-on-light card layout centered on screen
- Accent color: `#2563EB` (blue) for the result card and the Calculate button
- Safe-area aware via `SafeAreaView`
- Fully works in both portrait and landscape orientations

---

## Expo Configuration (`app.json`)

```json
{
  "expo": {
    "name": "Price Calculator",
    "slug": "price-weight-calc",
    "version": "1.0.0",
    "orientation": "default",
    "platforms": ["ios", "android"]
  }
}
```

---

## Running the App

```bash
# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Run on device/emulator
npx expo run:android
npx expo run:ios
```

---

## Conventions

- One component per file; no inline anonymous components
- All handler functions named `handle*` (e.g. `handleCalculate`, `handleReset`)
- Derived values computed inside the render function — no `useEffect` for math
- No `console.log` left in committed code

---

## Out of Scope

- No backend / API calls
- No navigation (single screen)
- No persistent storage
- No authentication
