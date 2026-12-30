# NBA Team Picker

Build your own five-player NBA team using real teams and players from ESPN's API.

## Features
- Browse all NBA teams and their rosters
- Sort players by height, weight, position and stats
- Pick five players and see your team totals
- Save and delete teams

## Built with
- React, TypeScript, Vite and Tailwind CSS (frontend)
- Python (backend)

## Running locally

### Prerequisites
- Node.js and npm
- Python 3

### 1. Clone and install
```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>/nba
npm install
pip install -r requirements.txt
```

### 2. Start the backend
```bash
cd src
python3 api.py
```

### 3. Start the frontend
In a second terminal, from the `nba` folder:
```bash
npm run dev
```

Then open http://localhost:5173.