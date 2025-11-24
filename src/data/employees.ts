import { type Employee } from "../types";

export const employees: Employee[] = [
  {
    id: "emp1",
    role: "Senior Software Engineer",
    bio: "A detail-oriented developer who values independence and professional growth.",
    baselineScores: {
      autonomy: 7,
      recognition: 6,
      workload: 5,
      growth: 7,
      managementSupport: 6,
    },
  },
  {
    id: "emp2",
    role: "UX Designer",
    bio: "Creative thinker who thrives on feedback and collaborative work.",
    baselineScores: {
      autonomy: 6,
      recognition: 5,
      workload: 6,
      growth: 6,
      managementSupport: 7,
    },
  },
  {
    id: "emp3",
    role: "QA Engineer",
    bio: "Detail-oriented quality advocate who ensures thorough testing and values clear requirements.",
    baselineScores: {
      autonomy: 5,
      recognition: 6,
      workload: 7,
      growth: 5,
      managementSupport: 6,
    },
  },
];
