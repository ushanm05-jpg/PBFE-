# Pro Battle Field (PBFE) - A MOBA Game

A multiplayer online battle arena (MOBA) game similar to Honor of Kings, built with modern web and game development technologies.

## Features

- **5v5 Team Battles**: Compete in strategic team-based combat
- **Multiple Heroes**: Each with unique abilities and playstyles
- **Dynamic Map**: Lane-based map with turrets, minions, and jungle
- **Real-time Multiplayer**: WebSocket-based real-time gameplay
- **Hero Progression**: Level up abilities and purchase items during matches
- **Team Coordination**: Work together to destroy enemy base

## Tech Stack

### Frontend
- **Framework**: React + TypeScript
- **Graphics**: Babylon.js / Phaser 3 (game engine)
- **State Management**: Redux
- **Networking**: Socket.io for real-time communication
- **UI**: Tailwind CSS

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Real-time**: Socket.io
- **Database**: MongoDB
- **Game Logic**: Custom game engine
- **Authentication**: JWT

## Project Structure

```
PBFE-/
├── frontend/              # React-based game client
│   ├── public/
│   ├── src/
│   │   ├── components/    # Game UI components
│   │   ├── pages/         # Game screens
│   │   ├── store/         # Redux store
│   │   ├── services/      # API & socket services
│   │   ├── hooks/         # Custom React hooks
│   │   └── App.tsx
│   └── package.json
├── backend/               # Node.js game server
│   ├── src/
│   │   ├── server.ts      # Express server
│   │   ├── game/          # Game engine logic
│   │   │   ├── Game.ts
│   │   │   ├── Hero.ts
│   │   │   ├── Map.ts
│   │   │   └── abilities/
│   │   ├── sockets/       # WebSocket handlers
│   │   ├── models/        # MongoDB models
│   │   ├── controllers/   # Business logic
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth, validation
│   │   └── config/        # Configuration
│   └── package.json
├── shared/                # Shared types & constants
│   ├── types.ts
│   └── constants.ts
├── docker-compose.yml
└── .env.example
```

## Installation

### Prerequisites
- Node.js 18+
- MongoDB
- npm or yarn

### Setup

1. Clone the repository
```bash
git clone https://github.com/ushanm05-jpg/PBFE-.git
cd PBFE-
```

2. Install dependencies
```bash
# Frontend
cd frontend && npm install

# Backend
cd ../backend && npm install
```

3. Setup environment variables
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Start services
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm start
```

## Game Mechanics

### Heroes
- **Assassin**: High damage, low HP - burst damage dealers
- **Mage**: AOE damage, high ability power - area control
- **Warrior**: High HP, tanky - frontline defenders
- **Marksman**: Ranged damage - consistent DPS
- **Support**: Healing, utility - team enablers

### Map
- **3 Lanes**: Top, Middle, Bottom
- **Jungle**: Central area with camps for objective farming
- **Turrets**: Defense structures protecting each lane
- **Base**: Final objective - destroy enemy base to win

### Economy
- Kill minions for gold
- Get kills for bounties
- Purchase items to increase stats
- Level up abilities (Q, W, E, R)

### Objectives
- **Minion Waves**: Push lanes with allied units
- **Jungle Camps**: Blue Buff (mana/CDR), Red Buff (damage), Raptors (XP)
- **Dragon/Baron**: Powerful neutral objectives for team buffs
- **Turrets**: Destroy to open paths to enemy base

## API Endpoints

```
Authentication
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/refresh

User
GET    /api/users/profile
GET    /api/users/heroes
POST   /api/users/select-hero

Match
GET    /api/matches
POST   /api/matches/create
GET    /api/matches/:id

Leaderboard
GET    /api/leaderboard
GET    /api/leaderboard/heroes
```

## WebSocket Events

```
Connection
- connect
- disconnect

Game
- game:start
- game:update (state sync)
- game:end

Player Actions
- hero:move
- hero:ability (Q, W, E, R)
- hero:attack
- item:purchase

Notifications
- chat:message
- notification:kill
- notification:objective
```

## Development

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```

### Run Tests
```bash
npm test
```

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## Roadmap

- [ ] Core game engine
- [ ] Hero system (10+ heroes)
- [ ] Map implementation
- [ ] Real-time multiplayer
- [ ] Ranked matchmaking
- [ ] Hero progression & cosmetics
- [ ] Spectator mode
- [ ] Replay system
- [ ] Mobile support
- [ ] Cross-platform play

## License

MIT

## Contact

Created by ushanm05-jpg
