import { type Scenario, type Choice } from "../types";

interface ScenarioScreenProps {
  scenario: Scenario;
  currentIndex: number;
  totalScenarios: number;
  onChoiceSelect: (choice: Choice) => void;
}

export function ScenarioScreen({
  scenario,
  currentIndex,
  totalScenarios,
  onChoiceSelect,
}: ScenarioScreenProps) {
  const progress = ((currentIndex + 1) / totalScenarios) * 100;

  return (
    <div style={{ minHeight: "100vh", padding: "48px 5%" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "48px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            <div
              style={{
                flex: 1,
                height: "4px",
                background: "#1e293b",
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${progress}%`,
                  background: "#3b82f6",
                  transition: "width 0.5s ease",
                }}
              />
            </div>
            <span
              style={{
                fontSize: "14px",
                color: "#94a3b8",
                fontWeight: "500",
                whiteSpace: "nowrap",
              }}
            >
              {currentIndex + 1} of {totalScenarios}
            </span>
          </div>

          <h2
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#e2e8f0",
              marginBottom: "16px",
              lineHeight: "1.3",
            }}
          >
            {scenario.title}
          </h2>
          <p
            style={{
              fontSize: "17px",
              lineHeight: "1.7",
              color: "#94a3b8",
              maxWidth: "900px",
            }}
          >
            {scenario.description}
          </p>
        </div>

        <div>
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
            Your Response
          </h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {scenario.choices.map((choice) => (
              <button
                key={choice.id}
                onClick={() => onChoiceSelect(choice)}
                style={{
                  padding: "24px",
                  textAlign: "left",
                  cursor: "pointer",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  background: "#1e293b",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#3b82f6";
                  e.currentTarget.style.background = "#1e293b";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#334155";
                  e.currentTarget.style.background = "#1e293b";
                }}
              >
                <div
                  style={{
                    fontWeight: "600",
                    fontSize: "16px",
                    marginBottom: "8px",
                    color: "#e2e8f0",
                  }}
                >
                  {choice.label}
                </div>
                <div
                  style={{
                    fontSize: "15px",
                    color: "#94a3b8",
                    lineHeight: "1.6",
                  }}
                >
                  {choice.explanation}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
