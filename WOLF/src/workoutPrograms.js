
export const workoutPrograms = [
  // ==========================================
  // 2 DAYS - FULL BODY
  // ==========================================
  {
    id: "full-body-2-beginner",
    name: "Full Body Starter",
    splitId: "full-body-2",
    level: "Beginner",
    goals: ["muscle_gain", "general_fitness"],
    duration: 45,
    description: "A simple full-body program for beginners.",
    schedule: [
      {
        day: 1,
        name: "Full Body A",
        exercises: [
          { exerciseId: "barbell-bench-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "lat-pulldown", sets: 3, reps: "10-12", rest: 90 },
          { exerciseId: "leg-press", sets: 3, reps: "10-12", rest: 120 },
          { exerciseId: "lateral-raises", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "crunches", sets: 2, reps: "15-20", rest: 45 },
        ],
      },
      {
        day: 2,
        name: "Full Body B",
        exercises: [
          { exerciseId: "incline-dumbbell-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "seated-cable-row", sets: 3, reps: "10-12", rest: 90 },
          { exerciseId: "leg-curl", sets: 3, reps: "10-15", rest: 90 },
          { exerciseId: "dumbbell-shoulder-press", sets: 2, reps: "10-12", rest: 90 },
          { exerciseId: "plank", sets: 2, reps: "30-45 sec", rest: 45 },
        ],
      },
    ],
  },

  // ==========================================
  // 3 DAYS - FULL BODY
  // ==========================================
  {
    id: "full-body-3-beginner",
    name: "Full Body Foundation",
    splitId: "full-body-3",
    level: "Beginner",
    goals: ["muscle_gain", "general_fitness"],
    duration: 50,
    description: "Build strength and learn the main movement patterns.",
    schedule: [
      {
        day: 1,
        name: "Full Body A",
        exercises: [
          { exerciseId: "barbell-bench-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "lat-pulldown", sets: 3, reps: "10-12", rest: 90 },
          { exerciseId: "leg-press", sets: 3, reps: "10-12", rest: 120 },
          { exerciseId: "lateral-raises", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "crunches", sets: 2, reps: "15-20", rest: 45 },
        ],
      },
      {
        day: 2,
        name: "Full Body B",
        exercises: [
          { exerciseId: "incline-dumbbell-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "seated-cable-row", sets: 3, reps: "10-12", rest: 90 },
          { exerciseId: "leg-curl", sets: 3, reps: "10-15", rest: 90 },
          { exerciseId: "dumbbell-shoulder-press", sets: 2, reps: "10-12", rest: 90 },
          { exerciseId: "plank", sets: 2, reps: "30-45 sec", rest: 45 },
        ],
      },
      {
        day: 3,
        name: "Full Body C",
        exercises: [
          { exerciseId: "push-ups", sets: 3, reps: "10-15", rest: 90 },
          { exerciseId: "one-arm-dumbbell-row", sets: 3, reps: "10-12", rest: 90 },
          { exerciseId: "romanian-deadlift", sets: 2, reps: "10-12", rest: 120 },
          { exerciseId: "rear-delt-fly", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "hammer-curl", sets: 2, reps: "10-12", rest: 60 },
        ],
      },
    ],
  },

  // ==========================================
  // 3 DAYS - PUSH PULL LEGS
  // ==========================================
  {
    id: "ppl-3-intermediate",
    name: "Push Pull Legs",
    splitId: "ppl-3",
    level: "Intermediate",
    goals: ["muscle_gain", "strength"],
    duration: 60,
    description: "A three-day split focused on individual training sessions.",
    schedule: [
      {
        day: 1,
        name: "Push Day",
        exercises: [
          { exerciseId: "barbell-bench-press", sets: 3, reps: "6-10", rest: 150 },
          { exerciseId: "incline-dumbbell-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "dumbbell-shoulder-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "lateral-raises", sets: 3, reps: "12-15", rest: 60 },
          { exerciseId: "triceps-pushdown", sets: 3, reps: "10-15", rest: 60 },
        ],
      },
      {
        day: 2,
        name: "Pull Day",
        exercises: [
          { exerciseId: "pull-ups", sets: 3, reps: "6-10", rest: 120 },
          { exerciseId: "barbell-row", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "seated-cable-row", sets: 2, reps: "10-12", rest: 90 },
          { exerciseId: "face-pulls", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "barbell-curl", sets: 3, reps: "10-12", rest: 60 },
        ],
      },
      {
        day: 3,
        name: "Leg Day",
        exercises: [
          { exerciseId: "barbell-squat", sets: 3, reps: "6-10", rest: 150 },
          { exerciseId: "romanian-deadlift", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "leg-extension", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "leg-curl", sets: 2, reps: "10-15", rest: 60 },
          { exerciseId: "calf-raises", sets: 3, reps: "12-20", rest: 60 },
        ],
      },
    ],
  },

  // ==========================================
  // 4 DAYS - UPPER LOWER
  // ==========================================
  {
    id: "upper-lower-4-beginner",
    name: "Upper Lower Foundation",
    splitId: "upper-lower-4",
    level: "Beginner",
    goals: ["muscle_gain", "general_fitness"],
    duration: 50,
    description: "A balanced four-day introduction to upper and lower training.",
    schedule: [
      {
        day: 1,
        name: "Upper Body A",
        exercises: [
          { exerciseId: "barbell-bench-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "lat-pulldown", sets: 3, reps: "10-12", rest: 90 },
          { exerciseId: "dumbbell-shoulder-press", sets: 2, reps: "10-12", rest: 90 },
          { exerciseId: "barbell-curl", sets: 2, reps: "10-12", rest: 60 },
          { exerciseId: "triceps-pushdown", sets: 2, reps: "10-15", rest: 60 },
        ],
      },
      {
        day: 2,
        name: "Lower Body A",
        exercises: [
          { exerciseId: "leg-press", sets: 3, reps: "10-12", rest: 120 },
          { exerciseId: "leg-curl", sets: 3, reps: "10-15", rest: 90 },
          { exerciseId: "romanian-deadlift", sets: 2, reps: "10-12", rest: 120 },
          { exerciseId: "calf-raises", sets: 3, reps: "12-20", rest: 60 },
        ],
      },
      {
        day: 3,
        name: "Upper Body B",
        exercises: [
          { exerciseId: "incline-dumbbell-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "seated-cable-row", sets: 3, reps: "10-12", rest: 90 },
          { exerciseId: "lateral-raises", sets: 3, reps: "12-15", rest: 60 },
          { exerciseId: "hammer-curl", sets: 2, reps: "10-12", rest: 60 },
          { exerciseId: "overhead-triceps-extension", sets: 2, reps: "10-15", rest: 60 },
        ],
      },
      {
        day: 4,
        name: "Lower Body B",
        exercises: [
          { exerciseId: "barbell-squat", sets: 3, reps: "8-10", rest: 120 },
          { exerciseId: "leg-extension", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "leg-curl", sets: 3, reps: "10-15", rest: 90 },
          { exerciseId: "plank", sets: 2, reps: "30-45 sec", rest: 45 },
        ],
      },
    ],
  },

  // ==========================================
  // 4 DAYS - TWO MUSCLE GROUPS
  // ==========================================
  {
    id: "two-muscles-4-intermediate",
    name: "Four Day Muscle Split",
    splitId: "two-muscles-4",
    level: "Intermediate",
    goals: ["muscle_gain", "strength"],
    duration: 60,
    description: "A classic bodybuilding-style four-day routine.",
    schedule: [
      {
        day: 1,
        name: "Chest & Triceps",
        exercises: [
          { exerciseId: "barbell-bench-press", sets: 3, reps: "6-10", rest: 150 },
          { exerciseId: "incline-dumbbell-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "cable-chest-fly", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "triceps-pushdown", sets: 3, reps: "10-15", rest: 60 },
          { exerciseId: "overhead-triceps-extension", sets: 2, reps: "10-12", rest: 60 },
        ],
      },
      {
        day: 2,
        name: "Back & Biceps",
        exercises: [
          { exerciseId: "lat-pulldown", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "barbell-row", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "seated-cable-row", sets: 2, reps: "10-12", rest: 90 },
          { exerciseId: "dumbbell-curl", sets: 3, reps: "10-12", rest: 60 },
          { exerciseId: "hammer-curl", sets: 2, reps: "10-12", rest: 60 },
        ],
      },
      {
        day: 3,
        name: "Shoulders & Abs",
        exercises: [
          { exerciseId: "dumbbell-shoulder-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "lateral-raises", sets: 3, reps: "12-15", rest: 60 },
          { exerciseId: "rear-delt-fly", sets: 3, reps: "12-15", rest: 60 },
          { exerciseId: "crunches", sets: 3, reps: "15-20", rest: 45 },
          { exerciseId: "plank", sets: 2, reps: "30-45 sec", rest: 45 },
        ],
      },
      {
        day: 4,
        name: "Legs",
        exercises: [
          { exerciseId: "barbell-squat", sets: 3, reps: "8-10", rest: 150 },
          { exerciseId: "leg-press", sets: 2, reps: "10-12", rest: 120 },
          { exerciseId: "romanian-deadlift", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "leg-curl", sets: 2, reps: "10-15", rest: 90 },
          { exerciseId: "calf-raises", sets: 3, reps: "12-20", rest: 60 },
        ],
      },
    ],
  },

  // ==========================================
  // 5 DAYS - PPL + UPPER LOWER
  // ==========================================
  {
    id: "ppl-upper-lower-5-intermediate",
    name: "PPL + Upper Lower",
    splitId: "ppl-upper-lower-5",
    level: "Intermediate",
    goals: ["muscle_gain", "strength"],
    duration: 60,
    description: "Five training days combining PPL and upper-lower training.",
    schedule: [
      {
        day: 1,
        name: "Push",
        exercises: [
          { exerciseId: "barbell-bench-press", sets: 3, reps: "6-10", rest: 150 },
          { exerciseId: "incline-dumbbell-press", sets: 2, reps: "8-12", rest: 120 },
          { exerciseId: "lateral-raises", sets: 3, reps: "12-15", rest: 60 },
          { exerciseId: "triceps-pushdown", sets: 2, reps: "10-15", rest: 60 },
        ],
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          { exerciseId: "pull-ups", sets: 3, reps: "6-10", rest: 120 },
          { exerciseId: "barbell-row", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "face-pulls", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "hammer-curl", sets: 2, reps: "10-12", rest: 60 },
        ],
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          { exerciseId: "barbell-squat", sets: 3, reps: "6-10", rest: 150 },
          { exerciseId: "romanian-deadlift", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "leg-curl", sets: 2, reps: "10-15", rest: 90 },
          { exerciseId: "calf-raises", sets: 2, reps: "12-20", rest: 60 },
        ],
      },
      {
        day: 4,
        name: "Upper Body",
        exercises: [
          { exerciseId: "incline-dumbbell-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "seated-cable-row", sets: 3, reps: "10-12", rest: 90 },
          { exerciseId: "dumbbell-shoulder-press", sets: 2, reps: "10-12", rest: 90 },
          { exerciseId: "barbell-curl", sets: 2, reps: "10-12", rest: 60 },
          { exerciseId: "overhead-triceps-extension", sets: 2, reps: "10-12", rest: 60 },
        ],
      },
      {
        day: 5,
        name: "Lower Body",
        exercises: [
          { exerciseId: "leg-press", sets: 3, reps: "10-12", rest: 120 },
          { exerciseId: "leg-extension", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "leg-curl", sets: 3, reps: "10-15", rest: 90 },
          { exerciseId: "plank", sets: 2, reps: "30-45 sec", rest: 45 },
        ],
      },
    ],
  },

  // ==========================================
  // 6 DAYS - PPL x2
  // ==========================================
  {
    id: "ppl-6-intermediate",
    name: "Push Pull Legs x2",
    splitId: "ppl-6",
    level: "Intermediate",
    goals: ["muscle_gain", "strength"],
    duration: 60,
    description: "A six-day routine with two variations of each training day.",
    schedule: [
      {
        day: 1,
        name: "Push A",
        exercises: [
          { exerciseId: "barbell-bench-press", sets: 3, reps: "6-10", rest: 150 },
          { exerciseId: "dumbbell-shoulder-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "lateral-raises", sets: 3, reps: "12-15", rest: 60 },
          { exerciseId: "triceps-pushdown", sets: 2, reps: "10-15", rest: 60 },
        ],
      },
      {
        day: 2,
        name: "Pull A",
        exercises: [
          { exerciseId: "pull-ups", sets: 3, reps: "6-10", rest: 120 },
          { exerciseId: "barbell-row", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "face-pulls", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "barbell-curl", sets: 3, reps: "10-12", rest: 60 },
        ],
      },
      {
        day: 3,
        name: "Legs A",
        exercises: [
          { exerciseId: "barbell-squat", sets: 3, reps: "6-10", rest: 150 },
          { exerciseId: "leg-curl", sets: 3, reps: "10-15", rest: 90 },
          { exerciseId: "leg-extension", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "calf-raises", sets: 3, reps: "12-20", rest: 60 },
        ],
      },
      {
        day: 4,
        name: "Push B",
        exercises: [
          { exerciseId: "incline-dumbbell-press", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "cable-chest-fly", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "lateral-raises", sets: 3, reps: "12-15", rest: 60 },
          { exerciseId: "overhead-triceps-extension", sets: 2, reps: "10-12", rest: 60 },
        ],
      },
      {
        day: 5,
        name: "Pull B",
        exercises: [
          { exerciseId: "lat-pulldown", sets: 3, reps: "10-12", rest: 90 },
          { exerciseId: "seated-cable-row", sets: 3, reps: "10-12", rest: 90 },
          { exerciseId: "rear-delt-fly", sets: 2, reps: "12-15", rest: 60 },
          { exerciseId: "hammer-curl", sets: 3, reps: "10-12", rest: 60 },
        ],
      },
      {
        day: 6,
        name: "Legs B",
        exercises: [
          { exerciseId: "leg-press", sets: 3, reps: "10-12", rest: 120 },
          { exerciseId: "romanian-deadlift", sets: 3, reps: "8-12", rest: 120 },
          { exerciseId: "leg-curl", sets: 2, reps: "10-15", rest: 90 },
          { exerciseId: "plank", sets: 2, reps: "30-45 sec", rest: 45 },
        ],
      },
    ],
  },
];

// ==========================================
// HELPER FUNCTIONS
// ==========================================

export const getProgramsBySplit = (splitId) => {
  return workoutPrograms.filter(
    (program) => program.splitId === splitId
  );
};

export const getProgramById = (programId) => {
  return workoutPrograms.find(
    (program) => program.id === programId
  ) || null;
};

export const getProgramsByLevel = (level) => {
  if (level === "All") return workoutPrograms;

  return workoutPrograms.filter(
    (program) => program.level === level
  );
};

export const getProgramsByGoal = (goal) => {
  return workoutPrograms.filter(
    (program) => program.goals.includes(goal)
  );
};
