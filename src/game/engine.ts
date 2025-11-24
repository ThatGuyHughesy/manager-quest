import {
  type Employee,
  type GameState,
  type DriverScores,
  type Choice,
  type PathId,
  type DriverKey,
} from "../types";

export function initializeGame(employees: Employee[]): GameState {
  const employeeScores: Record<string, DriverScores> = {};
  const initialScores: Record<string, DriverScores> = {};

  employees.forEach((emp) => {
    employeeScores[emp.id] = { ...emp.baselineScores };
    initialScores[emp.id] = { ...emp.baselineScores };
  });

  return {
    currentScenarioIndex: 0,
    gameFinished: false,
    selectedChoices: [],
    employeeScores,
    initialScores,
    pathWeights: {
      growthManager: 0,
      supportiveManager: 0,
      transactionalManager: 0,
      handsOffManager: 0,
      balancedCoach: 0,
    },
  };
}

export function mergeDriverScores(
  base: DriverScores,
  delta: DriverScores
): DriverScores {
  const result: DriverScores = { ...base };

  const driverKeys: DriverKey[] = [
    "autonomy",
    "recognition",
    "workload",
    "growth",
    "managementSupport",
  ];

  driverKeys.forEach((key) => {
    if (delta[key] !== undefined) {
      const currentValue = result[key] ?? 0;
      const newValue = currentValue + delta[key]!;
      result[key] = Math.max(0, Math.min(10, newValue));
    }
  });

  return result;
}

export function applyChoice(
  state: GameState,
  choice: Choice,
  totalScenarios: number
): GameState {
  const newState = { ...state };

  choice.effects.forEach((effect) => {
    const currentScores = newState.employeeScores[effect.employeeId];
    newState.employeeScores[effect.employeeId] = mergeDriverScores(
      currentScores,
      effect.delta
    );
  });

  const pathIds: PathId[] = [
    "growthManager",
    "supportiveManager",
    "transactionalManager",
    "handsOffManager",
    "balancedCoach",
  ];

  pathIds.forEach((pathId) => {
    newState.pathWeights[pathId] += choice.pathWeights[pathId];
  });

  newState.selectedChoices.push(choice.id);
  newState.currentScenarioIndex += 1;

  if (newState.currentScenarioIndex >= totalScenarios) {
    newState.gameFinished = true;
  }

  return newState;
}

export function calculateFinalPath(
  pathWeights: Record<PathId, number>
): PathId {
  let maxWeight = -Infinity;
  let finalPath: PathId = "balancedCoach";

  const pathIds: PathId[] = [
    "growthManager",
    "supportiveManager",
    "transactionalManager",
    "handsOffManager",
    "balancedCoach",
  ];

  pathIds.forEach((pathId) => {
    if (pathWeights[pathId] > maxWeight) {
      maxWeight = pathWeights[pathId];
      finalPath = pathId;
    }
  });

  return finalPath;
}

export function calculateEmployeeAverage(scores: DriverScores): number {
  const values = Object.values(scores).filter(
    (v) => v !== undefined
  ) as number[];

  if (values.length === 0) return 0;

  const sum = values.reduce((acc, val) => acc + val, 0);
  const avg = sum / values.length;

  return Math.round(avg * 10) / 10;
}

export function calculateTeamAverage(
  employeeScores: Record<string, DriverScores>
): number {
  const employeeAverages = Object.values(employeeScores).map((scores) =>
    calculateEmployeeAverage(scores)
  );

  if (employeeAverages.length === 0) return 0;

  const sum = employeeAverages.reduce((acc, val) => acc + val, 0);
  const avg = sum / employeeAverages.length;

  return Math.round(avg * 10) / 10;
}
