import { useState } from "react";
import { IntroScreen } from "./components/IntroScreen";
import { ScenarioScreen } from "./components/ScenarioScreen";
import { ResultsScreen } from "./components/ResultsScreen";
import { employees } from "./data/employees";
import { scenarios } from "./data/scenarios";
import { paths } from "./data/paths";
import { initializeGame, applyChoice, calculateFinalPath } from "./game/engine";
import { type GameState, type Choice } from "./types";

type Screen = "intro" | "scenario" | "results";

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("intro");
  const [gameState, setGameState] = useState<GameState>(
    initializeGame(employees)
  );

  const handleStart = () => {
    setCurrentScreen("scenario");
  };

  const handleChoiceSelect = (choice: Choice) => {
    const newState = applyChoice(gameState, choice, scenarios.length);
    setGameState(newState);

    if (newState.gameFinished) {
      setCurrentScreen("results");
    }
  };

  const handleRestart = () => {
    setGameState(initializeGame(employees));
    setCurrentScreen("intro");
  };

  const appStyle: React.CSSProperties = {
    minHeight: "100vh",
    background: "#0f172a",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif",
  };

  if (currentScreen === "intro") {
    return (
      <div style={appStyle}>
        <IntroScreen employees={employees} onStart={handleStart} />
      </div>
    );
  }

  if (currentScreen === "scenario") {
    const currentScenario = scenarios[gameState.currentScenarioIndex];
    return (
      <div style={appStyle}>
        <ScenarioScreen
          scenario={currentScenario}
          currentIndex={gameState.currentScenarioIndex}
          totalScenarios={scenarios.length}
          onChoiceSelect={handleChoiceSelect}
        />
      </div>
    );
  }

  if (currentScreen === "results") {
    const finalPathId = calculateFinalPath(gameState.pathWeights);
    const managerPath = paths.find((p) => p.id === finalPathId)!;

    return (
      <div style={appStyle}>
        <ResultsScreen
          employees={employees}
          initialScores={gameState.initialScores}
          finalScores={gameState.employeeScores}
          managerPath={managerPath}
          selectedChoiceIds={gameState.selectedChoices}
          scenarios={scenarios}
          onRestart={handleRestart}
        />
      </div>
    );
  }

  return null;
}

export default App;
