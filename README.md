# FIFA Player Cards

A simple FIFA player card gallery built with Create React App and React Bootstrap.

The app maps through a local array of players and displays each one in a
React Bootstrap card, with a responsive layout for desktop and mobile.

## Features

- Six players stored in `src/players.js`
- Reusable `Player` card component with default props and inline styles
- `PlayersList` component that maps over the player data and spreads each player
  into the card as props
- Responsive Bootstrap grid
- Local mock player photos and a placeholder image fallback

## Project structure

```text
src/
├── App.js             # Root component
├── PlayersList.js     # Renders all player cards
├── Player.js          # Single player card
├── players.js         # Player data
└── assets/
    └── player-placeholder.svg

public/
└── images/            # Local mock player photos
```

## Getting started

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tests and production build

```bash
npm test
npm run build
```

## Player images

The photos in `public/images` are real-world mock images downloaded from
Wikimedia Commons:

| File | Source |
| --- | --- |
| `lionel-messi.jpg` | [Leo Messi, Argentina v Egypt (2026)](https://commons.wikimedia.org/wiki/File:Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg) |
| `kylian-mbappe.jpg` | [Kylian Mbappé, France v Senegal (2026)](https://commons.wikimedia.org/wiki/File:Kylian_Mbappe_France_v_Senegal_16_June_2026-391_(cropped).jpg) |
| `erling-haaland.jpg` | [Erling Haaland, France v Norway (2026)](https://commons.wikimedia.org/wiki/File:Erling_Haaland_France_v_Norway_26_June_26-008.jpg) |
| `aitana-bonmati.jpg` | [Aitana Bonmatí at the 25th Laureus Awards](https://commons.wikimedia.org/wiki/File:25th_Laureus_World_Sports_Awards_-_240422_214032.jpg) |
| `lamine-yamal.jpg` | [Lamine Yamal, France v Spain (2026)](https://commons.wikimedia.org/wiki/File:Lamine_Yamal_France_v_Spain_7.24.26-142.jpg) |
| `son-heung-min.jpg` | [Son Heung-min at the BFA 2023](https://commons.wikimedia.org/wiki/File:BFA_2023_-2_Heung-Min_Son_(cropped).jpg) |

The images are used for demonstration purposes. See each linked file page for
its license and attribution requirements.

## Notes

- Default props are written as destructuring defaults because React 19 no longer
  supports `defaultProps` on function components.
- If an image cannot be loaded, the card falls back to the local placeholder.
