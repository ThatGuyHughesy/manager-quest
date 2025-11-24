import { type Employee } from "../types";

interface IntroScreenProps {
  employees: Employee[];
  onStart: () => void;
}

export function IntroScreen({ employees, onStart }: IntroScreenProps) {
  // Calculate overall team averages
  const calculateAverages = () => {
    const scoreKeys = [
      "autonomy",
      "recognition",
      "workload",
      "growth",
      "managementSupport",
    ] as const;
    const averages: Record<string, number> = {};

    scoreKeys.forEach((key) => {
      const sum = employees.reduce(
        (acc, emp) => acc + (emp.baselineScores[key] ?? 0),
        0
      );
      averages[key] = Math.round((sum / employees.length) * 10) / 10;
    });

    return averages;
  };

  const overallScores = calculateAverages();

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
            Manager Quest
          </h1>
          <p
            style={{
              fontSize: "18px",
              color: "#94a3b8",
              lineHeight: "1.6",
              maxWidth: "600px",
            }}
          >
            Navigate challenging workplace scenarios and discover your
            management style through data-driven insights.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "16px",
            marginBottom: "48px",
            maxWidth: "400px",
          }}
        >
          <div
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "8px",
              border: "1px solid #334155",
            }}
          >
            <div
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#3b82f6",
                marginBottom: "4px",
              }}
            >
              5
            </div>
            <div style={{ fontSize: "14px", color: "#94a3b8" }}>Scenarios</div>
          </div>
          <div
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "8px",
              border: "1px solid #334155",
            }}
          >
            <div
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#3b82f6",
                marginBottom: "4px",
              }}
            >
              {employees.length}
            </div>
            <div style={{ fontSize: "14px", color: "#94a3b8" }}>
              Team Members
            </div>
          </div>
        </div>

        <div style={{ marginBottom: "32px" }}>
          <h2
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "#e2e8f0",
              marginBottom: "20px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Overall Team Health
          </h2>
          <div
            style={{
              background: "#1e293b",
              border: "1px solid #334155",
              padding: "24px",
              borderRadius: "8px",
              maxWidth: "600px",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              {Object.entries(overallScores).map(([key, value]) => (
                <div
                  key={key}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 0",
                  }}
                >
                  <span
                    style={{
                      fontSize: "14px",
                      color: "#94a3b8",
                      textTransform: "capitalize",
                      fontWeight: "500",
                    }}
                  >
                    {key === "managementSupport" ? "Mgmt Support" : key}
                  </span>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div
                      style={{
                        width: "60px",
                        height: "8px",
                        background: "#0f172a",
                        borderRadius: "4px",
                        marginRight: "12px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${(value / 10) * 100}%`,
                          height: "100%",
                          background:
                            value >= 7
                              ? "#10b981"
                              : value >= 5
                              ? "#f59e0b"
                              : "#ef4444",
                          borderRadius: "4px",
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontSize: "15px",
                        fontWeight: "700",
                        color:
                          value >= 7
                            ? "#10b981"
                            : value >= 5
                            ? "#f59e0b"
                            : "#ef4444",
                        minWidth: "40px",
                      }}
                    >
                      {value}/10
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: "32px" }}>
          <h2
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "#e2e8f0",
              marginBottom: "20px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Your Team
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
              gap: "16px",
            }}
          >
            {employees.map((emp) => (
              <div
                key={emp.id}
                style={{
                  background: "#1e293b",
                  border: "1px solid #334155",
                  padding: "24px",
                  borderRadius: "8px",
                  transition: "all 0.2s ease",
                }}
              >
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: "600",
                    color: "#3b82f6",
                    margin: "0 0 8px 0",
                  }}
                >
                  {emp.role}
                </h3>
                <p
                  style={{
                    fontSize: "15px",
                    color: "#94a3b8",
                    lineHeight: "1.6",
                    margin: "0 0 16px 0",
                  }}
                >
                  {emp.bio}
                </p>
                <div style={{ marginTop: "16px" }}>
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#64748b",
                      marginBottom: "8px",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    Current State
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "8px",
                    }}
                  >
                    {Object.entries(emp.baselineScores).map(([key, value]) => (
                      <div
                        key={key}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "6px 0",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "13px",
                            color: "#94a3b8",
                            textTransform: "capitalize",
                          }}
                        >
                          {key === "managementSupport" ? "Mgmt Support" : key}
                        </span>
                        <div style={{ display: "flex", alignItems: "center" }}>
                          <div
                            style={{
                              width: "40px",
                              height: "6px",
                              background: "#0f172a",
                              borderRadius: "3px",
                              marginRight: "8px",
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                width: `${((value ?? 0) / 10) * 100}%`,
                                height: "100%",
                                background:
                                  (value ?? 0) >= 7
                                    ? "#10b981"
                                    : (value ?? 0) >= 5
                                    ? "#f59e0b"
                                    : "#ef4444",
                                borderRadius: "3px",
                              }}
                            />
                          </div>
                          <span
                            style={{
                              fontSize: "13px",
                              fontWeight: "600",
                              color:
                                (value ?? 0) >= 7
                                  ? "#10b981"
                                  : (value ?? 0) >= 5
                                  ? "#f59e0b"
                                  : "#ef4444",
                              minWidth: "20px",
                            }}
                          >
                            {value}/10
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onStart}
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
          Begin Assessment
        </button>
      </div>
    </div>
  );
}
