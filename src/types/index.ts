export type DriverKey =
  | "autonomy"
  | "recognition"
  | "workload"
  | "growth"
  | "managementSupport";

export type DriverScores = Partial<Record<DriverKey, number>>;

export type PathId =
  | "growthManager"
  | "supportiveManager"
  | "transactionalManager"
  | "handsOffManager"
  | "balancedCoach";

export interface DriverDelta {
  [key: string]: number;
}

export interface ChoiceEffect {
  employeeId: string;
  delta: DriverScores;
}

export interface Choice {
  id: string;
  label: string;
  explanation: string;
  effects: ChoiceEffect[];
  pathWeights: Record<PathId, number>;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  affectedEmployeeIds: string[];
  choices: Choice[];
}

export interface Employee {
  id: string;
  role: string;
  bio: string;
  baselineScores: DriverScores;
}

export interface PathArchetype {
  id: PathId;
  name: string;
  description: string;
}

export interface GameState {
  currentScenarioIndex: number;
  gameFinished: boolean;
  selectedChoices: string[];
  employeeScores: Record<string, DriverScores>;
  initialScores: Record<string, DriverScores>;
  pathWeights: Record<PathId, number>;
}
