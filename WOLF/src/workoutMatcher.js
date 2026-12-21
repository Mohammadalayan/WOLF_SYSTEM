
import { getSplitsByDays } from "./workoutSplits.js";
import { getProgramsBySplit } from "./workoutPrograms.js";
import { getExerciseById } from "./Exercises.js";

const normalize = (value) =>
  String(value).trim().toLowerCase();

const matchesEquipment = (exercise, availableEquipment) => {
  if (!exercise) return false;

  if (
    !availableEquipment ||
    availableEquipment.length === 0 ||
    availableEquipment.some((item) =>
      ["full gym", "gym", "all"].includes(normalize(item))
    )
  ) {
    return true;
  }

  const available = new Set(
    [...availableEquipment, "Bodyweight"].map(normalize)
  );

  const required = exercise.equipment || [];

  // Bodyweight means the exercise has a bodyweight option.
  if (required.some((item) => normalize(item) === "bodyweight")) {
    return true;
  }

  return required.every((item) =>
    available.has(normalize(item))
  );
};

const matchesProgramEquipment = (program, equipment) => {
  if (!equipment || equipment.length === 0) return true;

  return program.schedule.every((day) =>
    day.exercises.every((item) =>
      matchesEquipment(
        getExerciseById(item.exerciseId),
        equipment
      )
    )
  );
};

export const getAvailableSplits = (daysPerWeek) => {
  return getSplitsByDays(daysPerWeek);
};

export const getRecommendedPrograms = ({
  daysPerWeek,
  level = "All",
  goal = "All",
  equipment = [],
} = {}) => {
  const splits = getAvailableSplits(daysPerWeek);

  const programs = splits.flatMap((split) =>
    getProgramsBySplit(split.id)
  );

  return programs.filter((program) => {
    const matchesLevel =
      level === "All" || program.level === level;

    const matchesGoal =
      goal === "All" || program.goals.includes(goal);

    const equipmentMatch = matchesProgramEquipment(
      program,
      equipment
    );

    return matchesLevel && matchesGoal && equipmentMatch;
  });
};

export const getProgramsForSplit = ({
  splitId,
  level = "All",
  goal = "All",
  equipment = [],
} = {}) => {
  return getProgramsBySplit(splitId).filter((program) => {
    const matchesLevel =
      level === "All" || program.level === level;

    const matchesGoal =
      goal === "All" || program.goals.includes(goal);

    return (
      matchesLevel &&
      matchesGoal &&
      matchesProgramEquipment(program, equipment)
    );
  });
};

export const validateProgramExercises = (
  program,
  exercises
) => {
  const exerciseIds = new Set(
    exercises.map((exercise) => exercise.id)
  );

  return program.schedule.every((day) =>
    day.exercises.every((item) =>
      exerciseIds.has(item.exerciseId)
    )
  );
};
