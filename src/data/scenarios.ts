import { type Scenario } from "../types";

export const scenarios: Scenario[] = [
  {
    id: "scenario1",
    title: "Project Deadline Crunch",
    description:
      "Your team is facing a tight deadline on a critical project. The Senior Software Engineer and QA are feeling the pressure, while the UX Designer is concerned about work-life balance.",
    affectedEmployeeIds: ["emp1", "emp2", "emp3"],
    choices: [
      {
        id: "choice1a",
        label: "Push hard to meet the deadline",
        explanation: "Rally the team to work extra hours and deliver on time.",
        effects: [
          {
            employeeId: "emp1",
            delta: { workload: 2, autonomy: -1, recognition: 1 },
          },
          {
            employeeId: "emp2",
            delta: { workload: 2, recognition: 1 },
          },
          {
            employeeId: "emp3",
            delta: { workload: 2, managementSupport: -1 },
          },
        ],
        pathWeights: {
          growthManager: 0,
          supportiveManager: 0,
          transactionalManager: 3,
          handsOffManager: 0,
          balancedCoach: 1,
        },
      },
      {
        id: "choice1b",
        label: "Negotiate deadline extension",
        explanation:
          "Work with stakeholders to adjust timeline and reduce pressure.",
        effects: [
          {
            employeeId: "emp1",
            delta: { workload: -1, managementSupport: 2 },
          },
          {
            employeeId: "emp2",
            delta: { workload: -1, managementSupport: 2 },
          },
          {
            employeeId: "emp3",
            delta: { workload: -1, managementSupport: 2 },
          },
        ],
        pathWeights: {
          growthManager: 1,
          supportiveManager: 3,
          transactionalManager: 0,
          handsOffManager: 0,
          balancedCoach: 2,
        },
      },
      {
        id: "choice1c",
        label: "Let the team self-organize",
        explanation:
          "Trust the team to figure out their own approach to meeting the deadline.",
        effects: [
          {
            employeeId: "emp1",
            delta: { autonomy: 2, workload: 1 },
          },
          {
            employeeId: "emp2",
            delta: { autonomy: 1, workload: 1 },
          },
          {
            employeeId: "emp3",
            delta: { autonomy: 1, workload: 1, managementSupport: -1 },
          },
        ],
        pathWeights: {
          growthManager: 1,
          supportiveManager: 0,
          transactionalManager: 0,
          handsOffManager: 3,
          balancedCoach: 1,
        },
      },
      {
        id: "choice1d",
        label: "Cut scope to focus on MVP",
        explanation:
          "Work with stakeholders to reduce features and deliver a minimum viable product on time.",
        effects: [
          {
            employeeId: "emp1",
            delta: { workload: -1, autonomy: 1, managementSupport: 1 },
          },
          {
            employeeId: "emp2",
            delta: { workload: -1, managementSupport: 1 },
          },
          {
            employeeId: "emp3",
            delta: { workload: -1, managementSupport: 2 },
          },
        ],
        pathWeights: {
          growthManager: 1,
          supportiveManager: 2,
          transactionalManager: 2,
          handsOffManager: 0,
          balancedCoach: 3,
        },
      },
    ],
  },
  {
    id: "scenario2",
    title: "Performance Recognition",
    description:
      "The UX Designer has delivered exceptional work on the recent design overhaul. How do you acknowledge this achievement?",
    affectedEmployeeIds: ["emp2"],
    choices: [
      {
        id: "choice2a",
        label: "Public praise and team celebration",
        explanation:
          "Highlight the UX Designer's work in a team meeting and organize a celebration.",
        effects: [
          {
            employeeId: "emp2",
            delta: { recognition: 2, managementSupport: 1 },
          },
        ],
        pathWeights: {
          growthManager: 1,
          supportiveManager: 3,
          transactionalManager: 1,
          handsOffManager: 0,
          balancedCoach: 2,
        },
      },
      {
        id: "choice2b",
        label: "One-on-one recognition with development plan",
        explanation:
          "Meet privately to discuss achievements and future growth opportunities.",
        effects: [
          {
            employeeId: "emp2",
            delta: { recognition: 1, growth: 2, managementSupport: 1 },
          },
        ],
        pathWeights: {
          growthManager: 3,
          supportiveManager: 2,
          transactionalManager: 0,
          handsOffManager: 0,
          balancedCoach: 2,
        },
      },
      {
        id: "choice2c",
        label: "Brief acknowledgment, keep it professional",
        explanation:
          "Send a quick message acknowledging the work and move forward.",
        effects: [
          {
            employeeId: "emp2",
            delta: { recognition: -1, managementSupport: -1 },
          },
        ],
        pathWeights: {
          growthManager: 0,
          supportiveManager: 0,
          transactionalManager: 2,
          handsOffManager: 2,
          balancedCoach: 0,
        },
      },
      {
        id: "choice2d",
        label: "Reward with high-visibility project lead role",
        explanation:
          "Recognize the achievement by assigning them to lead an important upcoming project.",
        effects: [
          {
            employeeId: "emp2",
            delta: { recognition: 2, growth: 2, autonomy: 1, workload: 1 },
          },
        ],
        pathWeights: {
          growthManager: 3,
          supportiveManager: 1,
          transactionalManager: 1,
          handsOffManager: 1,
          balancedCoach: 3,
        },
      },
    ],
  },
  {
    id: "scenario3",
    title: "Learning Opportunity",
    description:
      "A chance to attend a prestigious QA conference has come up. The QA is eager to go, but it would mean missing a week of work during a busy period.",
    affectedEmployeeIds: ["emp3", "emp1", "emp2"],
    choices: [
      {
        id: "choice3a",
        label: "Send the QA and redistribute workload",
        explanation:
          "Invest in the QA's development and have the Senior Software Engineer and UX Designer cover.",
        effects: [
          {
            employeeId: "emp3",
            delta: { growth: 3, recognition: 1, managementSupport: 1 },
          },
          {
            employeeId: "emp1",
            delta: { workload: 1 },
          },
          {
            employeeId: "emp2",
            delta: { workload: 1 },
          },
        ],
        pathWeights: {
          growthManager: 3,
          supportiveManager: 2,
          transactionalManager: 0,
          handsOffManager: 0,
          balancedCoach: 2,
        },
      },
      {
        id: "choice3b",
        label: "Decline due to timing",
        explanation:
          "Explain that the timing doesnt work and look for future opportunities.",
        effects: [
          {
            employeeId: "emp3",
            delta: { growth: -2, recognition: -1 },
          },
        ],
        pathWeights: {
          growthManager: 0,
          supportiveManager: 0,
          transactionalManager: 3,
          handsOffManager: 1,
          balancedCoach: 0,
        },
      },
      {
        id: "choice3c",
        label: "Let the QA decide",
        explanation:
          "Present the pros and cons and let the QA make the final call.",
        effects: [
          {
            employeeId: "emp3",
            delta: { autonomy: 2, growth: 1 },
          },
        ],
        pathWeights: {
          growthManager: 1,
          supportiveManager: 1,
          transactionalManager: 0,
          handsOffManager: 3,
          balancedCoach: 2,
        },
      },
      {
        id: "choice3d",
        label: "Approve with knowledge-sharing requirement",
        explanation:
          "Send the QA to the conference with the expectation they'll present learnings to the team.",
        effects: [
          {
            employeeId: "emp3",
            delta: {
              growth: 2,
              recognition: 1,
              managementSupport: 1,
              workload: 1,
            },
          },
          {
            employeeId: "emp1",
            delta: { growth: 1 },
          },
          {
            employeeId: "emp2",
            delta: { growth: 1 },
          },
        ],
        pathWeights: {
          growthManager: 3,
          supportiveManager: 1,
          transactionalManager: 1,
          handsOffManager: 0,
          balancedCoach: 3,
        },
      },
    ],
  },
  {
    id: "scenario4",
    title: "Technical Disagreement",
    description:
      "The Senior Software Engineer and UX Designer have conflicting views on the architecture for a new feature. The debate is becoming heated and slowing progress.",
    affectedEmployeeIds: ["emp1", "emp2"],
    choices: [
      {
        id: "choice4a",
        label: "Make the final decision yourself",
        explanation:
          "Review both approaches and decide which direction to take.",
        effects: [
          {
            employeeId: "emp1",
            delta: { autonomy: -1, managementSupport: 1 },
          },
          {
            employeeId: "emp2",
            delta: { autonomy: -1, managementSupport: 1 },
          },
        ],
        pathWeights: {
          growthManager: 0,
          supportiveManager: 2,
          transactionalManager: 3,
          handsOffManager: 0,
          balancedCoach: 1,
        },
      },
      {
        id: "choice4b",
        label: "Facilitate a structured discussion",
        explanation:
          "Help them work through the decision together using a decision framework.",
        effects: [
          {
            employeeId: "emp1",
            delta: { autonomy: 1, growth: 1, managementSupport: 2 },
          },
          {
            employeeId: "emp2",
            delta: { autonomy: 1, growth: 1, managementSupport: 2 },
          },
        ],
        pathWeights: {
          growthManager: 2,
          supportiveManager: 2,
          transactionalManager: 0,
          handsOffManager: 0,
          balancedCoach: 3,
        },
      },
      {
        id: "choice4c",
        label: "Stay out of it",
        explanation:
          "Let them resolve the conflict on their own without intervention.",
        effects: [
          {
            employeeId: "emp1",
            delta: { autonomy: 1, managementSupport: -2 },
          },
          {
            employeeId: "emp2",
            delta: { autonomy: 1, managementSupport: -2 },
          },
        ],
        pathWeights: {
          growthManager: 0,
          supportiveManager: 0,
          transactionalManager: 1,
          handsOffManager: 3,
          balancedCoach: 0,
        },
      },
      {
        id: "choice4d",
        label: "Suggest building quick prototypes of both",
        explanation:
          "Propose they each build a small proof-of-concept to evaluate approaches with data.",
        effects: [
          {
            employeeId: "emp1",
            delta: { autonomy: 2, growth: 1, workload: 1, recognition: 1 },
          },
          {
            employeeId: "emp2",
            delta: { autonomy: 2, growth: 1, workload: 1, recognition: 1 },
          },
        ],
        pathWeights: {
          growthManager: 2,
          supportiveManager: 1,
          transactionalManager: 0,
          handsOffManager: 1,
          balancedCoach: 3,
        },
      },
    ],
  },
  {
    id: "scenario5",
    title: "Promotion Request",
    description:
      "The UX Designer has been with the team for two years and is requesting a promotion to Senior Designer. They've done solid work but haven't yet taken on the leadership responsibilities typically expected at the senior level.",
    affectedEmployeeIds: ["emp2", "emp1", "emp3"],
    choices: [
      {
        id: "choice5a",
        label: "Approve the promotion immediately",
        explanation:
          "Grant the promotion to recognize their contributions and boost morale.",
        effects: [
          {
            employeeId: "emp2",
            delta: { recognition: 3, managementSupport: 2, workload: 1 },
          },
          {
            employeeId: "emp1",
            delta: { recognition: -1 },
          },
        ],
        pathWeights: {
          growthManager: 1,
          supportiveManager: 3,
          transactionalManager: 0,
          handsOffManager: 1,
          balancedCoach: 1,
        },
      },
      {
        id: "choice5b",
        label: "Create a development plan with clear milestones",
        explanation:
          "Outline specific leadership and skill goals they need to achieve for promotion.",
        effects: [
          {
            employeeId: "emp2",
            delta: { growth: 3, managementSupport: 1, recognition: 1 },
          },
        ],
        pathWeights: {
          growthManager: 3,
          supportiveManager: 1,
          transactionalManager: 2,
          handsOffManager: 0,
          balancedCoach: 3,
        },
      },
      {
        id: "choice5c",
        label: "Decline and explain the gap",
        explanation:
          "Be direct that they're not ready yet and explain what senior level requires.",
        effects: [
          {
            employeeId: "emp2",
            delta: { recognition: -2, managementSupport: -1, growth: 1 },
          },
        ],
        pathWeights: {
          growthManager: 0,
          supportiveManager: 0,
          transactionalManager: 3,
          handsOffManager: 1,
          balancedCoach: 1,
        },
      },
      {
        id: "choice5d",
        label: "Offer a trial period with senior responsibilities",
        explanation:
          "Give them a 3-month opportunity to demonstrate senior-level capabilities before deciding.",
        effects: [
          {
            employeeId: "emp2",
            delta: {
              growth: 2,
              autonomy: 2,
              workload: 2,
              recognition: 1,
              managementSupport: 1,
            },
          },
          {
            employeeId: "emp1",
            delta: { workload: 1 },
          },
          {
            employeeId: "emp3",
            delta: { workload: 1 },
          },
        ],
        pathWeights: {
          growthManager: 3,
          supportiveManager: 2,
          transactionalManager: 1,
          handsOffManager: 0,
          balancedCoach: 3,
        },
      },
    ],
  },
];
