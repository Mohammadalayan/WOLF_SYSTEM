
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  saveWorkoutSet,
  getTodayWorkoutSets,
  getWorkoutHistory,
  getProgramProgress,
  getActiveWorkoutSession,
  startWorkoutSession,
  finishWorkoutSession,
  getSetsForSession,
} from "./Wolfstorage.jsx";

import { getExerciseById } from "./Exercises.js";

import "./workout.css";

// --------------------------------------------------
// EXERCISE LIBRARY
// --------------------------------------------------

const exercises = [
  { id: "barbell-bench-press", name: "Bench Press", muscle: "Chest", target: "Chest", rest: 90 },
  { id: "incline-dumbbell-press", name: "Incline Dumbbell Press", muscle: "Chest", target: "Upper Chest", rest: 90 },
  { id: "dumbbell-chest-fly", name: "Chest Fly", muscle: "Chest", target: "Chest", rest: 60 },
  { id: "push-ups", name: "Push Ups", muscle: "Chest", target: "Chest", rest: 60 },

  { id: "lat-pulldown", name: "Lat Pulldown", muscle: "Back", target: "Lats", rest: 90 },
  { id: "seated-cable-row", name: "Seated Cable Row", muscle: "Back", target: "Back", rest: 90 },
  { id: "barbell-row", name: "Barbell Row", muscle: "Back", target: "Back", rest: 120 },
  { id: "deadlift", name: "Deadlift", muscle: "Back", target: "Back", rest: 150 },

  { id: "overhead-press", name: "Shoulder Press", muscle: "Shoulders", target: "Shoulders", rest: 90 },
  { id: "lateral-raises", name: "Lateral Raises", muscle: "Shoulders", target: "Side Delts", rest: 60 },
  { id: "rear-delt-fly", name: "Rear Delt Fly", muscle: "Shoulders", target: "Rear Delts", rest: 60 },

  { id: "barbell-curl", name: "Biceps Curl", muscle: "Arms", target: "Biceps", rest: 60 },
  { id: "hammer-curl", name: "Hammer Curl", muscle: "Arms", target: "Biceps", rest: 60 },
  { id: "triceps-pushdown", name: "Triceps Pushdown", muscle: "Arms", target: "Triceps", rest: 60 },
  { id: "overhead-triceps-extension", name: "Overhead Triceps Extension", muscle: "Arms", target: "Triceps", rest: 60 },

  { id: "barbell-squat", name: "Squat", muscle: "Legs", target: "Quadriceps", rest: 120 },
  { id: "leg-press", name: "Leg Press", muscle: "Legs", target: "Legs", rest: 90 },
  { id: "leg-curl", name: "Leg Curl", muscle: "Legs", target: "Hamstrings", rest: 60 },
  { id: "calf-raises", name: "Calf Raises", muscle: "Legs", target: "Calves", rest: 60 },

  { id: "crunches", name: "Crunches", muscle: "Abs", target: "Abs", rest: 45 },
  { id: "plank", name: "Plank", muscle: "Abs", target: "Core", rest: 45 },
];

const muscles = [
  "All",
  "Chest",
  "Back",
  "Shoulders",
  "Arms",
  "Legs",
  "Abs",
];

const PLAN_STORAGE_KEY = "wolf_training_plan";

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const readSavedPlan = () => {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);

    // Supports both a direct program object and a nested program object.
    const program = parsed?.selectedProgram || parsed?.program || parsed;

    if (
      !program ||
      !program.id ||
      !Array.isArray(program.schedule) ||
      program.schedule.length === 0
    ) {
      return null;
    }

    return program;
  } catch (error) {
    console.error("Failed to load training plan:", error);
    return null;
  }
};

const normalizeName = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const getExerciseDetails = (plannedExercise) => {
  const exerciseId = plannedExercise?.exerciseId;

  const libraryExercise = exerciseId
    ? getExerciseById(exerciseId)
    : null;

  const name =
    libraryExercise?.name ||
    plannedExercise?.name ||
    plannedExercise?.exercise ||
    String(exerciseId || "Unknown Exercise")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());

  const matchedExercise =
    exercises.find(
      (item) =>
        item.id === exerciseId ||
        normalizeName(item.name) === normalizeName(name)
    ) || null;

  return {
    id: exerciseId || matchedExercise?.id || normalizeName(name),
    name,
    muscle:
      matchedExercise?.muscle ||
      libraryExercise?.muscle ||
      libraryExercise?.muscleGroup ||
      plannedExercise?.muscle ||
      "Other",
    target:
      matchedExercise?.target ||
      libraryExercise?.target ||
      name,
    rest: Number(
      plannedExercise?.rest ??
      matchedExercise?.rest ??
      60
    ),
    plannedSets: Number(plannedExercise?.sets) || 3,
    plannedReps: plannedExercise?.reps || "8-12",
    isPlanned: true,
  };
};

const formatReps = (value) => {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  return String(value);
};

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function WorkoutTimer() {
  const [program] = useState(() => readSavedPlan());

  const [activeSession, setActiveSession] = useState(() => {
    const session = getActiveWorkoutSession();

    if (!session) return null;

    const savedProgram = readSavedPlan();

    return savedProgram?.id === session.programId
      ? session
      : null;
  });

  const progress = useMemo(() => {
    if (!program) return null;

    return getProgramProgress(
      program.id,
      program.schedule.length
    );
  }, [program]);

  const currentDayIndex = activeSession
    ? activeSession.dayIndex
    : progress?.nextDayIndex || 0;

  const currentDay = program?.schedule?.[currentDayIndex] || null;

  const plannedExercises = useMemo(() => {
    if (!currentDay?.exercises) return [];

    return currentDay.exercises.map(getExerciseDetails);
  }, [currentDay]);

  const [muscle, setMuscle] = useState("All");

  const [exerciseName, setExerciseName] = useState(
    plannedExercises[0]?.name || exercises[0].name
  );

  const [weight, setWeight] = useState("20");
  const [reps, setReps] = useState("10");

  const [sets, setSets] = useState(() => getTodayWorkoutSets());
  const [history, setHistory] = useState(() => getWorkoutHistory());

  const [sessionSets, setSessionSets] = useState(() =>
    activeSession ? getSetsForSession(activeSession.id) : []
  );

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [restTime, setRestTime] = useState(0);
  const [message, setMessage] = useState("");

  const [showExtraExercises, setShowExtraExercises] = useState(false);
  const [workoutFinished, setWorkoutFinished] = useState(false);

  // --------------------------------------------------
  // EXERCISE SELECTION
  // --------------------------------------------------

  const selectedPlannedExercise = plannedExercises.find(
    (item) => item.name === exerciseName
  );

  const selectedLibraryExercise = exercises.find(
    (item) => item.name === exerciseName
  );

  const selectedExercise = selectedPlannedExercise || {
    ...(selectedLibraryExercise || exercises[0]),
    plannedSets: null,
    plannedReps: null,
    isPlanned: false,
  };

  const filteredExercises =
    muscle === "All"
      ? exercises
      : exercises.filter((item) => item.muscle === muscle);

  const availableExercises = useMemo(() => {
    if (!program || showExtraExercises) {
      return exercises;
    }

    return plannedExercises;
  }, [program, showExtraExercises, plannedExercises]);

  const exerciseSets = sessionSets.filter(
    (set) =>
      set.exerciseId === selectedExercise.id ||
      normalizeName(set.exercise) === normalizeName(exerciseName)
  );

  const completedSetsForExercise = exerciseSets.length;

  // --------------------------------------------------
  // SESSION MANAGEMENT
  // --------------------------------------------------

  const ensureSession = () => {
    if (!program) return null;

    if (activeSession) {
      return activeSession;
    }

    try {
      const session = startWorkoutSession({
        programId: program.id,
        dayIndex: currentDayIndex,
        dayNumber: currentDayIndex + 1,
        dayName: currentDay?.name || `Day ${currentDayIndex + 1}`,
        scheduleLength: program.schedule.length,
        plannedExercises: plannedExercises.map((item) => ({
          exerciseId: item.id,
          name: item.name,
          muscle: item.muscle,
          sets: item.plannedSets,
          reps: item.plannedReps,
          rest: item.rest,
        })),
      });

      setActiveSession(session);
      setSessionSets(getSetsForSession(session.id));

      return session;
    } catch (error) {
      setMessage(error.message || "Unable to start workout.");
      return null;
    }
  };

  // --------------------------------------------------
  // STOPWATCH
  // --------------------------------------------------

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setElapsed((value) => value + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  // --------------------------------------------------
  // REST TIMER
  // --------------------------------------------------

  useEffect(() => {
    if (restTime <= 0) return;

    const interval = setInterval(() => {
      setRestTime((value) => Math.max(0, value - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [restTime]);

  // --------------------------------------------------
  // REFRESH DATA
  // --------------------------------------------------

  useEffect(() => {
    const refreshData = () => {
      setSets(getTodayWorkoutSets());
      setHistory(getWorkoutHistory());

      if (activeSession) {
        setSessionSets(getSetsForSession(activeSession.id));
      }
    };

    window.addEventListener("wolf:workout-updated", refreshData);

    return () => {
      window.removeEventListener("wolf:workout-updated", refreshData);
    };
  }, [activeSession]);

  // --------------------------------------------------
  // TIME FORMAT
  // --------------------------------------------------

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;

    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  // --------------------------------------------------
  // MUSCLE FILTER
  // --------------------------------------------------

  const changeMuscle = (value) => {
    setMuscle(value);

    const nextExercise = exercises.find(
      (item) => value === "All" || item.muscle === value
    );

    if (nextExercise) {
      setExerciseName(nextExercise.name);
      setRestTime(0);
    }

    setMessage("");
  };

  // --------------------------------------------------
  // START / PAUSE / RESET
  // --------------------------------------------------

  const startTimer = () => {
    if (program && !ensureSession()) return;

    setRunning(true);
    setMessage("");
  };

  const pauseTimer = () => {
    setRunning(false);
  };

  const resetTimer = () => {
    setRunning(false);
    setElapsed(0);
  };

  // --------------------------------------------------
  // SAVE SET
  // --------------------------------------------------

  const addSet = () => {
    const numericWeight = Number(weight);
    const numericReps = Number(reps);

    if (!Number.isFinite(numericWeight) || numericWeight < 0) {
      setMessage("Enter a valid weight.");
      return;
    }

    if (!Number.isInteger(numericReps) || numericReps < 1) {
      setMessage("Enter a valid number of reps.");
      return;
    }

    const session = program ? ensureSession() : null;

    if (program && !session) return;

    const isExtra = Boolean(program && !selectedPlannedExercise);

    const savedSet = saveWorkoutSet({
      sessionId: session?.id || null,
      exerciseId: selectedExercise.id,
      exercise: selectedExercise.name,
      muscle: selectedExercise.muscle,
      weight: numericWeight,
      reps: numericReps,
      setNumber: exerciseSets.length + 1,
      isExtra,
    });

    setSets(getTodayWorkoutSets());
    setHistory(getWorkoutHistory());

    if (session) {
      setSessionSets(getSetsForSession(session.id));
    }

    setRestTime(selectedExercise.rest);
    setMessage(
      isExtra
        ? "Extra exercise set saved!"
        : "Set saved successfully!"
    );
  };

  // --------------------------------------------------
  // FINISH WORKOUT
  // --------------------------------------------------

  const handleFinishWorkout = () => {
    if (!program || !activeSession) {
      setMessage("Start your workout before finishing it.");
      return;
    }

    const completed = finishWorkoutSession(activeSession.id);

    if (!completed) {
      setMessage("Unable to finish workout.");
      return;
    }

    setRunning(false);
    setRestTime(0);
    setWorkoutFinished(true);
    setActiveSession(null);

    setSets(getTodayWorkoutSets());
    setHistory(getWorkoutHistory());
    setSessionSets([]);

    setMessage(
      "Workout completed! Your next program day is now unlocked."
    );
  };

  // --------------------------------------------------
  // VOLUME
  // --------------------------------------------------

  const todayVolume = sets.reduce(
    (total, set) =>
      total +
      (Number(set.weight) || 0) * (Number(set.reps) || 0),
    0
  );

  const sessionVolume = sessionSets.reduce(
    (total, set) =>
      total +
      (Number(set.weight) || 0) * (Number(set.reps) || 0),
    0
  );

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div className="wt-root">
      <div className="wt-layout">

        <header className="wt-top">
          <Link to="/" className="wt-back" aria-label="Back">
            ←
          </Link>

          <span className="wt-status">
            WOLF WORKOUT
          </span>
        </header>

        <section className="wt-card">
          <h1>
            {program ? "YOUR TRAINING SESSION" : "WORKOUT LIBRARY"}
          </h1>

          <p>
            {program
              ? "Follow your plan, record your performance, and beat your last session."
              : "Choose your muscle group and start training."}
          </p>
        </section>

        {/* PROGRAM DAY */}

        {program && (
          <section className="wolf-workout-section">
            <h2>YOUR PROGRAM</h2>

            <div className="wolf-exercise-info">
              <strong>{program.name}</strong>

              <span>
                DAY {currentDayIndex + 1} OF {program.schedule.length}
              </span>

              <span>
                {currentDay?.name || `Day ${currentDayIndex + 1}`}
              </span>

              <span>
                {activeSession
                  ? "SESSION IN PROGRESS"
                  : workoutFinished
                    ? "PREVIOUS SESSION COMPLETED"
                    : "READY TO START"}
              </span>
            </div>

            <div className="wolf-log-list">
              {plannedExercises.map((item, index) => {
                const completedCount = sessionSets.filter(
                  (set) =>
                    set.exerciseId === item.id ||
                    normalizeName(set.exercise) === normalizeName(item.name)
                ).length;

                return (
                  <button
                    type="button"
                    key={`${item.id}-${index}`}
                    className="wolf-log-item"
                    onClick={() => {
                      setExerciseName(item.name);
                      setShowExtraExercises(false);
                      setMessage("");
                    }}
                  >
                    <strong>{item.name}</strong>

                    <span>
                      {item.plannedSets} sets × {formatReps(item.plannedReps)} reps
                    </span>

                    <span>
                      {completedCount} sets logged
                    </span>
                  </button>
                );
              })}
            </div>

            {activeSession && (
              <div className="wolf-today-volume">
                <span>SESSION VOLUME</span>
                <strong>{sessionVolume.toLocaleString()} KG</strong>
                <span>{sessionSets.length} sets completed</span>
              </div>
            )}
          </section>
        )}

        {/* TWO COLUMNS */}

        <div className="wt-cols">

          <div className="wt-col">

            {/* MUSCLE GROUP */}

            <section className="wolf-workout-section">
              <h2>
                {program && !showExtraExercises
                  ? "PLANNED EXERCISES"
                  : "MUSCLE GROUP"}
              </h2>

              {(!program || showExtraExercises) && (
                <div className="wolf-muscle-list">
                  {muscles.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={
                        muscle === item
                          ? "wolf-chip active"
                          : "wolf-chip"
                      }
                      aria-pressed={muscle === item}
                      onClick={() => changeMuscle(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}

              {program && (
                <button
                  type="button"
                  className="wolf-save-set"
                  onClick={() => {
                    setShowExtraExercises((value) => !value);
                    setMuscle("All");

                    if (!showExtraExercises) {
                      setExerciseName(exercises[0].name);
                    } else if (plannedExercises[0]) {
                      setExerciseName(plannedExercises[0].name);
                    }

                    setMessage("");
                  }}
                >
                  {showExtraExercises
                    ? "BACK TO PLANNED EXERCISES"
                    : "ADD EXTRA EXERCISE"}
                </button>
              )}
            </section>

            {/* EXERCISE SELECT */}

            <section className="wolf-workout-section">
              <h2>SELECT EXERCISE</h2>

              <select
                className="wolf-select"
                aria-label="Exercise"
                value={exerciseName}
                onChange={(event) => {
                  setExerciseName(event.target.value);
                  setRestTime(0);
                  setMessage("");
                }}
              >
                {(program && !showExtraExercises
                  ? availableExercises
                  : filteredExercises
                ).map((item) => (
                  <option key={item.id || item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>

              <div className="wolf-exercise-info">
                <strong>{selectedExercise.name}</strong>

                <span>{selectedExercise.target}</span>

                <span>Rest: {selectedExercise.rest}s</span>

                {selectedExercise.isPlanned && (
                  <>
                    <span>
                      Target: {selectedExercise.plannedSets} sets
                    </span>

                    <span>
                      Reps: {formatReps(selectedExercise.plannedReps)}
                    </span>
                  </>
                )}

                {program && !selectedExercise.isPlanned && (
                  <span>Extra exercise — not part of your saved program</span>
                )}
              </div>
            </section>

            {/* TIMER */}

            <section className="wolf-workout-section">
              <h2>WORKOUT TIMER</h2>

              <div className="wolf-timer-display">
                {formatTime(elapsed)}
              </div>

              <div className="wolf-action-row">
                <button
                  type="button"
                  onClick={startTimer}
                  disabled={running || workoutFinished}
                >
                  START
                </button>

                <button
                  type="button"
                  onClick={pauseTimer}
                  disabled={!running}
                >
                  PAUSE
                </button>

                <button
                  type="button"
                  onClick={resetTimer}
                >
                  RESET
                </button>
              </div>
            </section>

            {/* SET LOG */}

            <section className="wolf-workout-section">
              <h2>LOG YOUR SET</h2>

              <div className="wolf-input-grid">
                <label>
                  Weight (KG)

                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.5"
                    value={weight}
                    onChange={(event) => setWeight(event.target.value)}
                    disabled={workoutFinished}
                  />
                </label>

                <label>
                  Reps

                  <input
                    type="number"
                    inputMode="numeric"
                    min="1"
                    step="1"
                    value={reps}
                    onChange={(event) => setReps(event.target.value)}
                    disabled={workoutFinished}
                  />
                </label>
              </div>

              <button
                type="button"
                className="wolf-save-set"
                onClick={addSet}
                disabled={workoutFinished}
              >
                COMPLETE SET + SAVE
              </button>

              {message && (
                <p className="wolf-message" role="status">
                  {message}
                </p>
              )}

              <p className="wolf-rest">
                {restTime > 0
                  ? `REST: ${formatTime(restTime)}`
                  : "READY FOR NEXT SET"}
              </p>

              <p className="wolf-set-count">
                Sets logged for this exercise: {exerciseSets.length}
              </p>
            </section>

            {/* FINISH */}

            {program && (
              <section className="wolf-workout-section">
                <h2>COMPLETE SESSION</h2>

                <p>
                  Finish your workout when you are done. Your program will
                  then move to the next training day.
                </p>

                <button
                  type="button"
                  className="wolf-save-set"
                  onClick={handleFinishWorkout}
                  disabled={!activeSession || workoutFinished}
                >
                  FINISH WORKOUT
                </button>
              </section>
            )}
          </div>

          {/* RIGHT COLUMN */}

          <div className="wt-col">

            {/* TODAY */}

            <section className="wolf-workout-section">
              <h2>TODAY'S WORKOUT</h2>

              <div className="wolf-today-volume">
                <span>TOTAL VOLUME</span>

                <strong>
                  {todayVolume.toLocaleString()} KG
                </strong>

                <span>{sets.length} sets completed</span>
              </div>

              {sets.length === 0 ? (
                <p className="wolf-empty">
                  No sets logged today. Start your workout!
                </p>
              ) : (
                <div className="wolf-log-list">
                  {[...sets].reverse().map((set) => (
                    <div className="wolf-log-item" key={set.id}>
                      <strong>{set.exercise}</strong>

                      <span>
                        {set.weight} KG × {set.reps} reps
                      </span>

                      <span>
                        {(Number(set.weight) * Number(set.reps)).toLocaleString()} KG volume
                      </span>

                      {set.isExtra && (
                        <span>Extra exercise</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* SESSION SETS */}

            {program && activeSession && (
              <section className="wolf-workout-section">
                <h2>THIS SESSION</h2>

                {sessionSets.length === 0 ? (
                  <p className="wolf-empty">
                    Your completed sets will appear here.
                  </p>
                ) : (
                  <div className="wolf-log-list">
                    {[...sessionSets].reverse().map((set) => (
                      <div className="wolf-log-item" key={set.id}>
                        <strong>{set.exercise}</strong>

                        <span>
                          Set {set.setNumber}: {set.weight} KG × {set.reps}
                        </span>

                        <span>
                          {set.isExtra ? "Extra exercise" : "Planned exercise"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* HISTORY */}

            <section className="wolf-workout-section">
              <h2>RECENT HISTORY</h2>

              {history.length === 0 ? (
                <p className="wolf-empty">
                  Your workout history will appear here.
                </p>
              ) : (
                <div className="wolf-log-list">
                  {history.slice(0, 8).map((set) => (
                    <div className="wolf-log-item" key={set.id}>
                      <strong>{set.exercise}</strong>

                      <span>{set.date}</span>

                      <span>
                        {set.weight} KG × {set.reps}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>

        <Link to="/" className="wolf-home-link">
          BACK TO DASHBOARD
        </Link>
      </div>
    </div>
  );
}
