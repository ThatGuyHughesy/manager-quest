# Manager Quest

An interactive management simulation game where you navigate workplace scenarios and discover your management style through data-driven insights.

## About

Manager Quest puts you in the role of a team manager making critical decisions across 5 realistic workplace scenarios. Each choice you make affects your team members' satisfaction across multiple dimensions including autonomy, recognition, workload, growth opportunities, and management support.

At the end of the game, you'll discover your management archetype based on your decisions:

- **Growth Manager** - Prioritizes development and learning opportunities
- **Supportive Manager** - Focuses on providing strong guidance and backing
- **Transactional Manager** - Maintains clear expectations and accountability
- **Hands-Off Manager** - Gives maximum autonomy and independence
- **Balanced Coach** - Adapts style to meet diverse team needs

## Features

- 5 challenging workplace scenarios with 4 choices each
- Real-time impact on team member satisfaction metrics
- Visual feedback on how your decisions affect the team
- Personalized management style assessment
- Clean, modern UI with dark theme

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **GitHub Pages** - Deployment

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/thatguyhughesy/manager-quest.git
   cd manager-quest
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run deploy` - Deploy to GitHub Pages

## Deployment

### Automatic Deployment (GitHub Actions)

The project is configured to automatically deploy to GitHub Pages when you push to the main branch:

1. Push your changes:

   ```bash
   git push origin main
   ```

2. Go to your repository Settings → Pages
3. Set Source to "GitHub Actions"
4. The site will be automatically deployed

### Manual Deployment

You can also deploy manually:

```bash
npm run deploy
```

This will build the project and push it to the `gh-pages` branch.

## Project Structure

```
manager-quest/
├── src/
│   ├── components/       # React components
│   │   ├── IntroScreen.tsx
│   │   ├── ScenarioScreen.tsx
│   │   └── ResultsScreen.tsx
│   ├── data/            # Game data
│   │   ├── employees.ts  # Team member definitions
│   │   ├── scenarios.ts  # Scenario definitions
│   │   └── paths.ts      # Management archetype definitions
│   ├── game/            # Game logic
│   │   └── engine.ts
│   ├── types/           # TypeScript types
│   │   └── index.ts
│   ├── App.tsx          # Main app component
│   └── main.tsx         # Entry point
├── .github/
│   └── workflows/
│       └── deploy.yml   # GitHub Actions deployment
└── vite.config.ts       # Vite configuration
```

## How It Works

### Game Mechanics

1. **Team Members**: You manage 3 employees, each with their own personality and baseline satisfaction scores
2. **Scenarios**: Face 5 different workplace situations
3. **Choices**: Each scenario has 4 options, each affecting team members differently
4. **Metrics**: Track 5 key satisfaction drivers:
   - Autonomy
   - Recognition
   - Workload
   - Growth
   - Management Support
5. **Outcome**: Your choices accumulate to reveal your dominant management style

### Score Calculation

- Each choice affects one or more team members' satisfaction scores
- Scores are tracked across all 5 metrics
- Your management archetype is determined by weighted path scores based on your choices

## Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new scenarios
- Propose new management archetypes
- Improve the UI/UX

## License

MIT

## Live Demo

[View Live Demo](https://thatguyhughesy.github.io/manager-quest/)
