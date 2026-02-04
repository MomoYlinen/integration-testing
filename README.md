# Hex to RGB API

Express REST API that converts hex colors to RGB with some test cases for the API.

## Setup

```bash
git clone <repository-url>
cd IntegrationTesting
npm install
npm start
```

## API

**POST** `/api/hex-to-rgb`

```json
{ "hex": "#2626ab" }
```

Returns: `{ "r": 38, "g": 38, "b": 171 }`

## Tests

Run tests:

```bash
npm test
```

**Test coverage:**

- `hexToRgb.test.js` - Unit tests for hex to RGB conversion
  - Converts a valid hex string
  - Returns null for invalid hex

- `route.test.js` - Integration tests for API endpoint
  - Returns RGB for a valid hex (200 status)
  - Returns 400 for invalid hex
