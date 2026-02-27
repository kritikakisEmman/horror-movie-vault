# 🎬 Horror Movie Vault 💀

A React app for horror movie fans. Search for horror movies, get a random horror pick, and manage your personal watchlist — all powered by the TMDB API.

## Features

- **Search** horror movies by title
- **Random Horror Pick** — discover something new with one click
- **Watchlist** — add and remove movies, saved in localStorage
- Powered by the [TMDB API](https://www.themoviedb.org/)

## Tech Stack

- React 19
- Vite 7
- Axios
- TMDB API

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/kritikakisEmman/horror-movie-vault.git
cd horror-movie-vault
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example env file and add your TMDB API key:

```bash
cp .env.example .env
```

Then open `.env` and replace `your_tmdb_api_key_here` with your actual key.
Get a free API key at [themoviedb.org](https://www.themoviedb.org/settings/api).

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_TMDB_API_KEY` | Your TMDB API key |

> The `.env` file is **not** committed to git. Never share your API key publicly.
