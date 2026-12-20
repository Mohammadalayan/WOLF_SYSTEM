
export const exercises = [
  // CHEST
  {
    id: "barbell-bench-press",
    name: "Barbell Bench Press",
    muscleGroup: "Chest",
    primaryMuscles: ["Chest"],
    secondaryMuscles: ["Triceps", "Front Delts"],
    equipment: ["Barbell", "Bench"],
    movementPattern: "Horizontal Push",
    level: "Beginner",
    type: "Compound",
  },
  {
    id: "incline-dumbbell-press",
    name: "Incline Dumbbell Press",
    muscleGroup: "Chest",
    primaryMuscles: ["Upper Chest"],
    secondaryMuscles: ["Triceps", "Front Delts"],
    equipment: ["Dumbbells", "Incline Bench"],
    movementPattern: "Incline Push",
    level: "Beginner",
    type: "Compound",
  },
  {
    id: "decline-bench-press",
    name: "Decline Bench Press",
    muscleGroup: "Chest",
    primaryMuscles: ["Lower Chest"],
    secondaryMuscles: ["Triceps", "Front Delts"],
    equipment: ["Barbell", "Decline Bench"],
    movementPattern: "Decline Push",
    level: "Intermediate",
    type: "Compound",
  },
  {
    id: "dumbbell-chest-fly",
    name: "Dumbbell Chest Fly",
    muscleGroup: "Chest",
    primaryMuscles: ["Chest"],
    secondaryMuscles: ["Front Delts"],
    equipment: ["Dumbbells", "Bench"],
    movementPattern: "Horizontal Adduction",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "cable-chest-fly",
    name: "Cable Chest Fly",
    muscleGroup: "Chest",
    primaryMuscles: ["Chest"],
    secondaryMuscles: ["Front Delts"],
    equipment: ["Cable Machine"],
    movementPattern: "Horizontal Adduction",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "push-ups",
    name: "Push Ups",
    muscleGroup: "Chest",
    primaryMuscles: ["Chest"],
    secondaryMuscles: ["Triceps", "Front Delts", "Core"],
    equipment: ["Bodyweight"],
    movementPattern: "Horizontal Push",
    level: "Beginner",
    type: "Compound",
  },

  // BACK
  {
    id: "pull-ups",
    name: "Pull Ups",
    muscleGroup: "Back",
    primaryMuscles: ["Lats"],
    secondaryMuscles: ["Biceps", "Upper Back"],
    equipment: ["Pull Up Bar"],
    movementPattern: "Vertical Pull",
    level: "Advanced",
    type: "Compound",
  },
  {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    muscleGroup: "Back",
    primaryMuscles: ["Lats"],
    secondaryMuscles: ["Biceps", "Upper Back"],
    equipment: ["Cable Machine"],
    movementPattern: "Vertical Pull",
    level: "Beginner",
    type: "Compound",
  },
  {
    id: "barbell-row",
    name: "Barbell Row",
    muscleGroup: "Back",
    primaryMuscles: ["Upper Back"],
    secondaryMuscles: ["Lats", "Biceps", "Rear Delts"],
    equipment: ["Barbell"],
    movementPattern: "Horizontal Pull",
    level: "Intermediate",
    type: "Compound",
  },
  {
    id: "seated-cable-row",
    name: "Seated Cable Row",
    muscleGroup: "Back",
    primaryMuscles: ["Mid Back"],
    secondaryMuscles: ["Lats", "Biceps", "Rear Delts"],
    equipment: ["Cable Machine"],
    movementPattern: "Horizontal Pull",
    level: "Beginner",
    type: "Compound",
  },
  {
    id: "one-arm-dumbbell-row",
    name: "One Arm Dumbbell Row",
    muscleGroup: "Back",
    primaryMuscles: ["Lats"],
    secondaryMuscles: ["Biceps", "Upper Back"],
    equipment: ["Dumbbell", "Bench"],
    movementPattern: "Horizontal Pull",
    level: "Beginner",
    type: "Compound",
  },
  {
    id: "deadlift",
    name: "Deadlift",
    muscleGroup: "Back",
    primaryMuscles: ["Lower Back", "Posterior Chain"],
    secondaryMuscles: ["Glutes", "Hamstrings", "Traps"],
    equipment: ["Barbell"],
    movementPattern: "Hip Hinge",
    level: "Advanced",
    type: "Compound",
  },
  {
    id: "straight-arm-pulldown",
    name: "Straight Arm Pulldown",
    muscleGroup: "Back",
    primaryMuscles: ["Lats"],
    secondaryMuscles: ["Triceps", "Core"],
    equipment: ["Cable Machine"],
    movementPattern: "Shoulder Extension",
    level: "Beginner",
    type: "Isolation",
  },

  // SHOULDERS
  {
    id: "overhead-press",
    name: "Overhead Press",
    muscleGroup: "Shoulders",
    primaryMuscles: ["Front Delts"],
    secondaryMuscles: ["Side Delts", "Triceps"],
    equipment: ["Barbell"],
    movementPattern: "Vertical Push",
    level: "Intermediate",
    type: "Compound",
  },
  {
    id: "dumbbell-shoulder-press",
    name: "Dumbbell Shoulder Press",
    muscleGroup: "Shoulders",
    primaryMuscles: ["Front Delts"],
    secondaryMuscles: ["Side Delts", "Triceps"],
    equipment: ["Dumbbells"],
    movementPattern: "Vertical Push",
    level: "Beginner",
    type: "Compound",
  },
  {
    id: "lateral-raises",
    name: "Dumbbell Lateral Raises",
    muscleGroup: "Shoulders",
    primaryMuscles: ["Side Delts"],
    secondaryMuscles: ["Traps"],
    equipment: ["Dumbbells"],
    movementPattern: "Shoulder Abduction",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "rear-delt-fly",
    name: "Rear Delt Fly",
    muscleGroup: "Shoulders",
    primaryMuscles: ["Rear Delts"],
    secondaryMuscles: ["Upper Back"],
    equipment: ["Dumbbells"],
    movementPattern: "Horizontal Abduction",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "face-pulls",
    name: "Face Pulls",
    muscleGroup: "Shoulders",
    primaryMuscles: ["Rear Delts"],
    secondaryMuscles: ["Traps", "Rotator Cuff"],
    equipment: ["Cable Machine"],
    movementPattern: "Horizontal Pull",
    level: "Beginner",
    type: "Isolation",
  },

  // BICEPS
  {
    id: "barbell-curl",
    name: "Barbell Curl",
    muscleGroup: "Arms",
    primaryMuscles: ["Biceps"],
    secondaryMuscles: ["Forearms"],
    equipment: ["Barbell"],
    movementPattern: "Elbow Flexion",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "dumbbell-curl",
    name: "Dumbbell Curl",
    muscleGroup: "Arms",
    primaryMuscles: ["Biceps"],
    secondaryMuscles: ["Forearms"],
    equipment: ["Dumbbells"],
    movementPattern: "Elbow Flexion",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "hammer-curl",
    name: "Hammer Curl",
    muscleGroup: "Arms",
    primaryMuscles: ["Brachialis"],
    secondaryMuscles: ["Biceps", "Forearms"],
    equipment: ["Dumbbells"],
    movementPattern: "Elbow Flexion",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "preacher-curl",
    name: "Preacher Curl",
    muscleGroup: "Arms",
    primaryMuscles: ["Biceps"],
    secondaryMuscles: ["Forearms"],
    equipment: ["EZ Bar", "Preacher Bench"],
    movementPattern: "Elbow Flexion",
    level: "Beginner",
    type: "Isolation",
  },

  // TRICEPS
  {
    id: "triceps-pushdown",
    name: "Triceps Pushdown",
    muscleGroup: "Arms",
    primaryMuscles: ["Triceps"],
    secondaryMuscles: [],
    equipment: ["Cable Machine"],
    movementPattern: "Elbow Extension",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "overhead-triceps-extension",
    name: "Overhead Triceps Extension",
    muscleGroup: "Arms",
    primaryMuscles: ["Triceps"],
    secondaryMuscles: [],
    equipment: ["Dumbbell"],
    movementPattern: "Elbow Extension",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "close-grip-bench-press",
    name: "Close Grip Bench Press",
    muscleGroup: "Arms",
    primaryMuscles: ["Triceps"],
    secondaryMuscles: ["Chest", "Front Delts"],
    equipment: ["Barbell", "Bench"],
    movementPattern: "Horizontal Push",
    level: "Intermediate",
    type: "Compound",
  },

  // LEGS
  {
    id: "barbell-squat",
    name: "Barbell Squat",
    muscleGroup: "Legs",
    primaryMuscles: ["Quadriceps"],
    secondaryMuscles: ["Glutes", "Core"],
    equipment: ["Barbell", "Squat Rack"],
    movementPattern: "Squat",
    level: "Intermediate",
    type: "Compound",
  },
  {
    id: "leg-press",
    name: "Leg Press",
    muscleGroup: "Legs",
    primaryMuscles: ["Quadriceps"],
    secondaryMuscles: ["Glutes"],
    equipment: ["Leg Press Machine"],
    movementPattern: "Squat",
    level: "Beginner",
    type: "Compound",
  },
  {
    id: "leg-extension",
    name: "Leg Extension",
    muscleGroup: "Legs",
    primaryMuscles: ["Quadriceps"],
    secondaryMuscles: [],
    equipment: ["Leg Extension Machine"],
    movementPattern: "Knee Extension",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "leg-curl",
    name: "Leg Curl",
    muscleGroup: "Legs",
    primaryMuscles: ["Hamstrings"],
    secondaryMuscles: [],
    equipment: ["Leg Curl Machine"],
    movementPattern: "Knee Flexion",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "romanian-deadlift",
    name: "Romanian Deadlift",
    muscleGroup: "Legs",
    primaryMuscles: ["Hamstrings"],
    secondaryMuscles: ["Glutes", "Lower Back"],
    equipment: ["Barbell"],
    movementPattern: "Hip Hinge",
    level: "Intermediate",
    type: "Compound",
  },
  {
    id: "walking-lunges",
    name: "Walking Lunges",
    muscleGroup: "Legs",
    primaryMuscles: ["Quadriceps", "Glutes"],
    secondaryMuscles: ["Hamstrings", "Core"],
    equipment: ["Dumbbells", "Bodyweight"],
    movementPattern: "Lunge",
    level: "Intermediate",
    type: "Compound",
  },
  {
    id: "calf-raises",
    name: "Standing Calf Raises",
    muscleGroup: "Legs",
    primaryMuscles: ["Calves"],
    secondaryMuscles: [],
    equipment: ["Machine", "Bodyweight"],
    movementPattern: "Plantar Flexion",
    level: "Beginner",
    type: "Isolation",
  },

  // ABS
  {
    id: "crunches",
    name: "Crunches",
    muscleGroup: "Abs",
    primaryMuscles: ["Abs"],
    secondaryMuscles: [],
    equipment: ["Bodyweight"],
    movementPattern: "Spinal Flexion",
    level: "Beginner",
    type: "Isolation",
  },
  {
    id: "plank",
    name: "Plank",
    muscleGroup: "Abs",
    primaryMuscles: ["Core"],
    secondaryMuscles: ["Abs"],
    equipment: ["Bodyweight"],
    movementPattern: "Anti Extension",
    level: "Beginner",
    type: "Isometric",
  },
  {
    id: "hanging-leg-raises",
    name: "Hanging Leg Raises",
    muscleGroup: "Abs",
    primaryMuscles: ["Lower Abs"],
    secondaryMuscles: ["Hip Flexors", "Core"],
    equipment: ["Pull Up Bar"],
    movementPattern: "Hip Flexion",
    level: "Intermediate",
    type: "Isolation",
  },
  {
    id: "cable-crunch",
    name: "Cable Crunch",
    muscleGroup: "Abs",
    primaryMuscles: ["Abs"],
    secondaryMuscles: [],
    equipment: ["Cable Machine"],
    movementPattern: "Spinal Flexion",
    level: "Beginner",
    type: "Isolation",
  },
];

// Get all exercises for a muscle group
export const getExercisesByMuscle = (muscleGroup) => {
  if (muscleGroup === "All") return exercises;

  return exercises.filter(
    (exercise) => exercise.muscleGroup === muscleGroup
  );
};

// Get one exercise by its unique ID
export const getExerciseById = (id) => {
  return exercises.find((exercise) => exercise.id === id) || null;
};

// Filter exercises by available equipment
export const getExercisesByEquipment = (availableEquipment) => {
  return exercises.filter((exercise) =>
    exercise.equipment.some((item) =>
      availableEquipment.includes(item)
    )
  );
};

// Filter exercises by difficulty level
export const getExercisesByLevel = (level) => {
  if (level === "All") return exercises;

  return exercises.filter(
    (exercise) => exercise.level === level
  );
};

// Search exercises by name or muscle
export const searchExercises = (searchTerm) => {
  const query = searchTerm.trim().toLowerCase();

  if (!query) return exercises;

  return exercises.filter((exercise) =>
    [
      exercise.name,
      exercise.muscleGroup,
      ...exercise.primaryMuscles,
      ...exercise.secondaryMuscles,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query)
  );
};
