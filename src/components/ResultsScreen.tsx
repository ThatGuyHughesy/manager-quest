import {
  type Employee,
  type DriverScores,
  type PathArchetype,
  type Scenario,
  type DriverKey,
} from "../types";
import { calculateEmployeeAverage, calculateTeamAverage } from "../game/engine";

interface ResultsScreenProps {
  employees: Employee[];
  initialScores: Record<string, DriverScores>;
  finalScores: Record<string, DriverScores>;
  managerPath: PathArchetype;
  selectedChoiceIds: string[];
  scenarios: Scenario[];
  onRestart: () => void;
}

export function ResultsScreen({
  employees,
  initialScores,
  finalScores,
  managerPath,
  onRestart,
}: ResultsScreenProps) {
  const teamAvgInitial = calculateTeamAverage(initialScores);
  const teamAvgFinal = calculateTeamAverage(finalScores);
  const teamDelta = Math.round((teamAvgFinal - teamAvgInitial) * 10) / 10;

  const driverKeys: DriverKey[] = [
    "autonomy",
    "recognition",
    "workload",
    "growth",
    "managementSupport",
  ];

  const driverLabels: Record<DriverKey, string> = {
    autonomy: "Autonomy",
    recognition: "Recognition",
    workload: "Workload",
    growth: "Growth",
    managementSupport: "Management Support",
  };

  const calculateDriverAverages = (
    scores: Record<string, DriverScores>
  ): Record<DriverKey, number> => {
    const result: Record<string, number> = {};

    driverKeys.forEach((key) => {
      const values = Object.values(scores)
        .map((s) => s[key])
        .filter((v) => v !== undefined) as number[];

      if (values.length > 0) {
        const avg = values.reduce((acc, v) => acc + v, 0) / values.length;
        result[key] = Math.round(avg * 10) / 10;
      }
    });

    return result as Record<DriverKey, number>;
  };

  const driverAvgsInitial = calculateDriverAverages(initialScores);
  const driverAvgsFinal = calculateDriverAverages(finalScores);

  const getTopDriverChange = (
    empId: string
  ): { driver: string; delta: number } | null => {
    const initial = initialScores[empId];
    const final = finalScores[empId];

    let maxDelta = 0;
    let topDriver = "";

    driverKeys.forEach((key) => {
      const initialVal = initial[key] ?? 0;
      const finalVal = final[key] ?? 0;
      const delta = finalVal - initialVal;

      if (Math.abs(delta) > Math.abs(maxDelta)) {
        maxDelta = delta;
        topDriver = driverLabels[key];
      }
    });

    if (maxDelta === 0) return null;

    return { driver: topDriver, delta: Math.round(maxDelta * 10) / 10 };
  };

  const formatDelta = (delta: number): string => {
    const sign = delta > 0 ? "+" : "";
    return `${sign}${delta}`;
  };

  return (
    <div style={{ minHeight: "100vh", padding: "48px 5%" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ marginBottom: "48px" }}>
          <h1
            style={{
              fontSize: "42px",
              fontWeight: "700",
              margin: "0 0 12px 0",
              color: "#e2e8f0",
              letterSpacing: "-0.5px",
            }}
          >
            Assessment Results
          </h1>
          <p
            style={{
              fontSize: "18px",
              color: "#94a3b8",
              lineHeight: "1.6",
              maxWidth: "600px",
            }}
          >
            Review your management approach and team impact metrics.
          </p>
        </div>

        <div
          style={{
            padding: "32px",
            background: "#1e293b",
            border: "1px solid #3b82f6",
            borderRadius: "8px",
            marginBottom: "40px",
          }}
        >
          <h2
            style={{
              fontSize: "24px",
              fontWeight: "700",
              margin: "0 0 12px 0",
              color: "#3b82f6",
            }}
          >
            {managerPath.name}
          </h2>
          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.6",
              margin: 0,
              color: "#94a3b8",
            }}
          >
            {managerPath.description}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
            marginBottom: "48px",
          }}
        >
          <div
            style={{
              background: "#1e293b",
              padding: "24px",
              borderRadius: "8px",
              border: "1px solid #334155",
            }}
          >
            <h3
              style={{
                fontSize: "14px",
                fontWeight: "600",
                color: "#94a3b8",
                marginBottom: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Overall Team Performance
            </h3>
            <div
              style={{
                fontSize: "16px",
                color: "#e2e8f0",
              }}
            >
              {teamAvgInitial} → {teamAvgFinal}{" "}
              <span
                style={{
                  color: teamDelta >= 0 ? "#10b981" : "#ef4444",
                  fontWeight: "700",
                  fontSize: "20px",
                }}
              >
                ({formatDelta(teamDelta)})
              </span>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: "48px" }}>
          <h3
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "#e2e8f0",
              marginBottom: "20px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Performance Drivers
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "12px",
            }}
          >
            {driverKeys.map((key) => {
              const initial = driverAvgsInitial[key] ?? 0;
              const final = driverAvgsFinal[key] ?? 0;
              const delta = Math.round((final - initial) * 10) / 10;

              return (
                <div
                  key={key}
                  style={{
                    padding: "16px",
                    background: "#1e293b",
                    border: `1px solid ${delta >= 0 ? "#10b981" : "#ef4444"}`,
                    borderRadius: "8px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#e2e8f0",
                      marginBottom: "8px",
                    }}
                  >
                    {driverLabels[key]}
                  </div>
                  <div style={{ fontSize: "15px", color: "#94a3b8" }}>
                    {initial} → {final}{" "}
                    <span
                      style={{
                        color: delta >= 0 ? "#10b981" : "#ef4444",
                        fontWeight: "700",
                      }}
                    >
                      ({formatDelta(delta)})
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ marginBottom: "48px" }}>
          <h3
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "#e2e8f0",
              marginBottom: "20px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Individual Team Member Results
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
              gap: "16px",
            }}
          >
            {employees.map((emp) => {
              const avgInitial = calculateEmployeeAverage(
                initialScores[emp.id]
              );
              const avgFinal = calculateEmployeeAverage(finalScores[emp.id]);
              const delta = Math.round((avgFinal - avgInitial) * 10) / 10;
              const topChange = getTopDriverChange(emp.id);

              return (
                <div
                  key={emp.id}
                  style={{
                    padding: "20px",
                    borderRadius: "8px",
                    background: "#1e293b",
                    border: "1px solid #334155",
                  }}
                >
                  <div style={{ marginBottom: "12px" }}>
                    <h4
                      style={{
                        fontSize: "16px",
                        fontWeight: "600",
                        color: "#3b82f6",
                        margin: "0 0 8px 0",
                      }}
                    >
                      {emp.role}
                    </h4>
                    <div
                      style={{
                        fontSize: "15px",
                        color: "#e2e8f0",
                      }}
                    >
                      {avgInitial} → {avgFinal}{" "}
                      <span
                        style={{
                          color: delta >= 0 ? "#10b981" : "#ef4444",
                          fontWeight: "700",
                        }}
                      >
                        ({formatDelta(delta)})
                      </span>
                    </div>
                  </div>
                  {topChange && (
                    <div
                      style={{
                        fontSize: "14px",
                        color: "#94a3b8",
                      }}
                    >
                      <strong style={{ color: "#e2e8f0" }}>Top Change:</strong>{" "}
                      {topChange.driver}{" "}
                      <span
                        style={{
                          color: topChange.delta >= 0 ? "#10b981" : "#ef4444",
                          fontWeight: "600",
                        }}
                      >
                        ({formatDelta(topChange.delta)})
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={onRestart}
          style={{
            padding: "16px 32px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "6px",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#2563eb";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#3b82f6";
          }}
        >
          Start New Assessment
        </button>
      </div>
    </div>
  );
}
