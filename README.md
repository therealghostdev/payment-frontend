# Payments Frontend

A simple Next.js frontend for interacting with the Payments API. Currently displays a list of payments fetched from the backend `/payments` endpoint.

## Tech Stack

- **Framework:** Next.js (React)
- **Language:** TypeScript
- **Styling:** TailwindCSS & shadcn
- **Data fetching:** Axios

---

## Running Locally

### Prerequisites

Make sure you have Node.js ≥18 and npm or yarn installed:

```bash
node -v
npm -v
```

### 1. Clone the repository

```bash
git clone <repo-url>
cd payments-frontend
```

### 2. Set up environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

`NEXT_PUBLIC_API_URL` points to the backend API. In Next.js, any variable exposed to the browser must be prefixed with `NEXT_PUBLIC_`.

### 3. Install dependencies

```bash
npm install
# or
yarn install
```

### 4. Start the development server

```bash
npm run dev
# or
yarn dev
```

The app will be available at `http://localhost:3001`. To change the port, update the dev script in `package.json` or set `PORT` in `.env.local`.

---

## Connecting to the Backend

The frontend fetches payment data from:

```
GET ${NEXT_PUBLIC_API_BASE_URL}/payments/list
```

Make sure the backend is running on `localhost:3000` before loading the page. If your backend is on a different host or port, update `NEXT_PUBLIC_API_URL` accordingly and cors implementation on backend /index.ts and rebuild image.

---

## Building for Production

```bash
npm run build
npm run start
```

This starts the optimised production build on `http://localhost:3001` (or your configured port).

---

## Notes

This is an early-stage frontend. Only the payments list is currently implemented — payment initiation and detailed transaction views are not yet built out.