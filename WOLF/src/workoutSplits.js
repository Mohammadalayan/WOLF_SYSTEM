
export const workoutSplits = [
  // 2 DAYS
  {
    id: "full-body-2",
    name: "Full Body",
    daysPerWeek: 2,
    description: "Train your entire body twice per week.",
    schedule: [
      { day: 1, name: "Full Body A", focus: ["Chest", "Back", "Legs", "Shoulders", "Arms"] },
      { day: 2, name: "Full Body B", focus: ["Chest", "Back", "Legs", "Shoulders", "Arms"] },
    ],
  },

  // 3 DAYS
  {
    id: "full-body-3",
    name: "Full Body",
    daysPerWeek: 3,
    description: "Train all major muscle groups three times per week.",
    schedule: [
      { day: 1, name: "Full Body A", focus: ["Chest", "Back", "Legs", "Shoulders"] },
      { day: 2, name: "Full Body B", focus: ["Chest", "Back", "Legs", "Arms"] },
      { day: 3, name: "Full Body C", focus: ["Chest", "Back", "Legs", "Shoulders"] },
    ],
  },
  {
    id: "ppl-3",
    name: "Push Pull Legs",
    daysPerWeek: 3,
    description: "Separate training into pushing, pulling and leg movements.",
    schedule: [
      { day: 1, name: "Push Day", focus: ["Chest", "Shoulders", "Triceps"] },
      { day: 2, name: "Pull Day", focus: ["Back", "Biceps", "Rear Delts"] },
      { day: 3, name: "Leg Day", focus: ["Quadriceps", "Hamstrings", "Glutes", "Calves"] },
    ],
  },

  // 4 DAYS
  {
    id: "upper-lower-4",
    name: "Upper Lower",
    daysPerWeek: 4,
    description: "Train upper and lower body twice per week.",
    schedule: [
      { day: 1, name: "Upper Body A", focus: ["Chest", "Back", "Shoulders", "Arms"] },
      { day: 2, name: "Lower Body A", focus: ["Quadriceps", "Hamstrings", "Glutes", "Calves"] },
      { day: 3, name: "Upper Body B", focus: ["Chest", "Back", "Shoulders", "Arms"] },
      { day: 4, name: "Lower Body B", focus: ["Quadriceps", "Hamstrings", "Glutes", "Calves"] },
    ],
  },
  {
    id: "two-muscles-4",
    name: "Two Muscle Groups",
    daysPerWeek: 4,
    description: "Train two main muscle groups per session.",
    schedule: [
      { day: 1, name: "Chest & Triceps", focus: ["Chest", "Triceps"] },
      { day: 2, name: "Back & Biceps", focus: ["Back", "Biceps"] },
      { day: 3, name: "Shoulders & Abs", focus: ["Shoulders", "Abs"] },
      { day: 4, name: "Legs", focus: ["Quadriceps", "Hamstrings", "Glutes", "Calves"] },
    ],
  },

  // 5 DAYS
  {
    id: "ppl-upper-lower-5",
    name: "PPL + Upper Lower",
    daysPerWeek: 5,
    description: "Combine Push Pull Legs with additional upper and lower sessions.",
    schedule: [
      { day: 1, name: "Push", focus: ["Chest", "Shoulders", "Triceps"] },
      { day: 2, name: "Pull", focus: ["Back", "Biceps", "Rear Delts"] },
      { day: 3, name: "Legs", focus: ["Quadriceps", "Hamstrings", "Glutes", "Calves"] },
      { day: 4, name: "Upper Body", focus: ["Chest", "Back", "Shoulders", "Arms"] },
      { day: 5, name: "Lower Body", focus: ["Quadriceps", "Hamstrings", "Glutes", "Calves"] },
    ],
  },

  // 6 DAYS
  {
    id: "ppl-6",
    name: "Push Pull Legs x2",
    daysPerWeek: 6,
    description: "Repeat Push Pull Legs twice per week.",
    schedule: [
      { day: 1, name: "Push A", focus: ["Chest", "Shoulders", "Triceps"] },
      { day: 2, name: "Pull A", focus: ["Back", "Biceps", "Rear Delts"] },
      { day: 3, name: "Legs A", focus: ["Quadriceps", "Hamstrings", "Glutes", "Calves"] },
      { day: 4, name: "Push B", focus: ["Chest", "Shoulders", "Triceps"] },
      { day: 5, name: "Pull B", focus: ["Back", "Biceps", "Rear Delts"] },
      { day: 6, name: "Legs B", focus: ["Quadriceps", "Hamstrings", "Glutes", "Calves"] },
    ],
  },
  {
    id: "two-muscles-6",
    name: "Two Muscle Groups",
    daysPerWeek: 6,
    description: "A six-day bodybuilding split with balanced muscle group distribution.",
    schedule: [
      { day: 1, name: "Chest & Triceps", focus: ["Chest", "Triceps"] },
      { day: 2, name: "Back & Biceps", focus: ["Back", "Biceps"] },
      { day: 3, name: "Shoulders & Abs", focus: ["Shoulders", "Abs"] },
      { day: 4, name: "Legs", focus: ["Quadriceps", "Hamstrings", "Glutes", "Calves"] },
      { day: 5, name: "Chest & Back", focus: ["Chest", "Back"] },
      { day: 6, name: "Arms & Shoulders", focus: ["Biceps", "Triceps", "Shoulders"] },
    ],
  },
];

export const getSplitsByDays = (days) => {
  return workoutSplits.filter(
    (split) => split.daysPerWeek === Number(days)
  );
};
