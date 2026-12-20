
import React, { useMemo, useState } from "react";

import {
  getAvailableSplits,
  getProgramsForSplit,
} from "./workoutMatcher.js";

import { getExerciseById } from "./exercises.js";
import "./workout-planner.css";

const STORAGE_KEY = "wolf_training_plan";

// --------------------------------------------------
// STORAGE
// --------------------------------------------------

function readSavedPlan() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) return null;

    const parsed = JSON.parse(raw);

    const plan =
      parsed?.selectedProgram ||
      parsed?.program ||
      parsed;

    if (
      !plan ||
      !plan.id ||
      !Array.isArray(plan.schedule) ||
      plan.schedule.length === 0
    ) {
      return null;
    }

    return plan;
  } catch (error) {
    console.error("Failed to load training plan:", error);
    return null;
  }
}

function persistPlan(plan) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    return true;
  } catch (error) {
    console.error("Failed to save training plan:", error);
    return false;
  }
}

function cloneSchedule(schedule) {
  return schedule.map((day, index) => ({
    ...day,
    day: index + 1,
    name: day.name || `Day ${index + 1}`,
    exercises: (day.exercises || []).map((item) => ({
      ...item,
    })),
  }));
}

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

function WorkoutPlanner() {
  const [savedPlan, setSavedPlan] = useState(readSavedPlan);

  const [daysPerWeek, setDaysPerWeek] = useState(
    () => readSavedPlan()?.schedule?.length || 3
  );

  const [selectedSplit, setSelectedSplit] = useState(null);
  const [selectedProgram, setSelectedProgram] = useState(null);

  const [selectedDay, setSelectedDay] = useState(0);
  const [activeTab, setActiveTab] = useState("week");

  const [message, setMessage] = useState("");

  // --------------------------------------------------
  // AVAILABLE SPLITS
  // --------------------------------------------------

  const splits = useMemo(
    () => getAvailableSplits(daysPerWeek),
    [daysPerWeek]
  );

  // --------------------------------------------------
  // AVAILABLE PROGRAMS
  // --------------------------------------------------

  const programs = useMemo(() => {
    if (!selectedSplit) return [];

    return getProgramsForSplit({
      splitId: selectedSplit,
      level: "All",
      goal: "All",
    });
  }, [selectedSplit]);

  // --------------------------------------------------
  // CURRENT WORKOUT
  // --------------------------------------------------

  const activeWorkout = savedPlan?.schedule?.[selectedDay] || null;

  // --------------------------------------------------
  // SAVE NEW PLAN
  // --------------------------------------------------

  const savePlan = () => {
    if (!selectedProgram) {
      setMessage("Please select a training program first.");
      return;
    }

    const schedule = cloneSchedule(selectedProgram.schedule);

    const plan = {
      ...selectedProgram,
      selectedSplit,
      schedule,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const saved = persistPlan(plan);

    if (!saved) {
      setMessage("Unable to save your training plan.");
      return;
    }

    setSavedPlan(plan);
    setDaysPerWeek(schedule.length);
    setSelectedDay(0);
    setActiveTab("week");
    setMessage("");
  };

  // --------------------------------------------------
  // UPDATE EXERCISE
  // --------------------------------------------------

  const updateExercise = (exerciseIndex, field, value) => {
    setSavedPlan((current) => {
      if (!current) return current;

      const updated = {
        ...current,

        schedule: current.schedule.map((day, dayIndex) => {
          if (dayIndex !== selectedDay) return day;

          return {
            ...day,

            exercises: day.exercises.map((exercise, index) => {
              if (index !== exerciseIndex) return exercise;

              return {
                ...exercise,
                [field]: value,
              };
            }),
          };
        }),

        updatedAt: new Date().toISOString(),
      };

      persistPlan(updated);

      return updated;
    });
  };

  // --------------------------------------------------
  // REMOVE PLAN
  // --------------------------------------------------

  const removePlan = () => {
    const confirmed = window.confirm(
      "Are you sure you want to remove your training plan?"
    );

    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);

    setSavedPlan(null);
    setSelectedSplit(null);
    setSelectedProgram(null);
    setSelectedDay(0);
    setDaysPerWeek(3);
    setActiveTab("planner");
    setMessage("");
  };

  // --------------------------------------------------
  // NEW PLAN
  // --------------------------------------------------

  const startNewPlan = () => {
    setDaysPerWeek(savedPlan?.schedule?.length || 3);
    setSelectedSplit(null);
    setSelectedProgram(null);
    setMessage("");
    setActiveTab("planner");
  };

  // --------------------------------------------------
  // BACK TO DASHBOARD
  // --------------------------------------------------

  const backToDashboard = () => {
    if (savedPlan) {
      setSelectedDay(0);
      setActiveTab("week");
    }
  };

  // --------------------------------------------------
  // DAY NAME
  // --------------------------------------------------

  const getDayName = (day, index) => {
    return day.name || `Day ${index + 1}`;
  };

  // --------------------------------------------------
  // BUILDER
  // --------------------------------------------------

  if (!savedPlan || activeTab === "planner") {
    return (
      <main className="wolf-planner">

        <header className="wp-header">

          <div className="wp-brand">
            <div className="wp-logo">W</div>

            <div>
              <h1>WOLF</h1>
              <span>TRAIN SMARTER. GET STRONGER.</span>
            </div>
          </div>

          <button
            className="wp-back-btn"
            onClick={backToDashboard}
            disabled={!savedPlan}
          >
            Back to Dashboard
          </button>

        </header>

        <section className="wp-builder">

          <div className="wp-section-heading">
            <span className="wp-eyebrow">
              WOLF WORKOUT SYSTEM
            </span>

            <h2>Build Your Training Plan</h2>

            <p>
              Choose your training schedule, select a split,
              and find the program that fits your goals.
            </p>
          </div>

          {/* STEP 01: TRAINING FREQUENCY */}

          <section className="wp-step">

            <div className="wp-step-title">
              <span>01</span>

              <div>
                <h3>Training Frequency</h3>
                <p>How many days can you train per week?</p>
              </div>
            </div>

            <div className="wp-days-options">

              {[2, 3, 4, 5, 6].map((day) => (
                <button
                  type="button"
                  key={day}
                  className={
                    daysPerWeek === day
                      ? "wp-day-option active"
                      : "wp-day-option"
                  }
                  onClick={() => {
                    setDaysPerWeek(day);
                    setSelectedSplit(null);
                    setSelectedProgram(null);
                    setMessage("");
                  }}
                >
                  <strong>{day}</strong>
                  <span>Days</span>
                </button>
              ))}

            </div>
          </section>

          {/* STEP 02: SPLIT */}

          <section className="wp-step">

            <div className="wp-step-title">
              <span>02</span>

              <div>
                <h3>Choose Your Split</h3>
                <p>
                  Select how you want to organize your training.
                </p>
              </div>
            </div>

            {splits.length === 0 ? (
              <div className="wp-empty">
                No training splits available.
              </div>
            ) : (
              <div className="wp-split-grid">

                {splits.map((split) => (
                  <button
                    type="button"
                    key={split.id}
                    className={
                      selectedSplit === split.id
                        ? "wp-split-card active"
                        : "wp-split-card"
                    }
                    onClick={() => {
                      setSelectedSplit(split.id);
                      setSelectedProgram(null);
                      setMessage("");
                    }}
                  >
                    <div className="wp-card-icon">✦</div>

                    <h4>{split.name}</h4>

                    <p>{split.description}</p>

                    <span>
                      {split.daysPerWeek} Training Days
                    </span>
                  </button>
                ))}

              </div>
            )}

          </section>

          {/* STEP 03: PROGRAMS */}

          {selectedSplit && (
            <section className="wp-step">

              <div className="wp-step-title">
                <span>03</span>

                <div>
                  <h3>Available Programs</h3>
                  <p>Choose a program to start with.</p>
                </div>
              </div>

              {programs.length === 0 ? (
                <div className="wp-empty">
                  No programs available for this split yet.
                </div>
              ) : (
                <div className="wp-program-grid">

                  {programs.map((program) => (
                    <button
                      type="button"
                      key={program.id}
                      className={
                        selectedProgram?.id === program.id
                          ? "wp-program-card active"
                          : "wp-program-card"
                      }
                      onClick={() => {
                        setSelectedProgram(program);
                        setMessage("");
                      }}
                    >
                      <div className="wp-program-top">
                        <span>{program.level}</span>
                        <span>{program.duration} MIN</span>
                      </div>

                      <h4>{program.name}</h4>

                      <p>{program.description}</p>

                      <div className="wp-program-footer">
                        <span>
                          {program.schedule.length} Training Days
                        </span>

                        <span>
                          {selectedProgram?.id === program.id
                            ? "Selected ✓"
                            : "View Program →"}
                        </span>
                      </div>
                    </button>
                  ))}

                </div>
              )}

            </section>
          )}

          {/* STEP 04: PREVIEW */}

          {selectedProgram && (
            <section className="wp-step">

              <div className="wp-step-title">
                <span>04</span>

                <div>
                  <h3>Program Preview</h3>
                  <p>Review your training sequence.</p>
                </div>
              </div>

              <div className="wp-preview">

                {selectedProgram.schedule.map((day, index) => (
                  <div className="wp-preview-day" key={index}>

                    <div>
                      <span>DAY {index + 1}</span>
                      <h4>{getDayName(day, index)}</h4>
                    </div>

                    <div className="wp-preview-exercises">

                      {day.exercises.map((item, exerciseIndex) => {
                        const exercise = getExerciseById(
                          item.exerciseId
                        );

                        return (
                          <span key={`${item.exerciseId}-${exerciseIndex}`}>
                            {exercise?.name || item.exerciseId}
                          </span>
                        );
                      })}

                    </div>

                  </div>
                ))}

              </div>

              <button
                type="button"
                className="wp-primary-btn"
                onClick={savePlan}
              >
                Save My Training Plan <span>→</span>
              </button>

            </section>
          )}

          {message && (
            <p className="wolf-message" role="status">
              {message}
            </p>
          )}

        </section>
      </main>
    );
  }

  // --------------------------------------------------
  // SAVED PROGRAM DASHBOARD
  // --------------------------------------------------

  return (
    <main className="wolf-planner">

      <header className="wp-header">

        <div className="wp-brand">
          <div className="wp-logo">W</div>

          <div>
            <h1>WOLF</h1>
            <span>TRAIN SMARTER. GET STRONGER.</span>
          </div>
        </div>

        <div className="wp-header-date">
          <strong>YOUR PROGRAM</strong>

          <span>
            {savedPlan.schedule.length} training days
          </span>
        </div>

        <button
          type="button"
          className="wp-new-btn"
          onClick={startNewPlan}
        >
          + New Plan
        </button>

      </header>

      {/* SEQUENTIAL PROGRAM DAYS */}

      <nav className="wp-weekbar">

        {savedPlan.schedule.map((day, index) => (
          <button
            type="button"
            key={`program-day-${index}`}
            className={
              selectedDay === index
                ? "wp-week-day active"
                : "wp-week-day"
            }
            onClick={() => setSelectedDay(index)}
          >
            <span>DAY</span>
            <strong>{index + 1}</strong>
            <i />
          </button>
        ))}

      </nav>

      <div className="wp-dashboard">

        {/* SIDEBAR */}

        <aside className="wp-sidebar">

          <div className="wp-stats-card">

            <span className="wp-eyebrow">
              YOUR TRAINING PLAN
            </span>

            <h2>{savedPlan.name}</h2>

            <div className="wp-stats-row">

              <div>
                <strong>{savedPlan.schedule.length}</strong>
                <span>Days / Week</span>
              </div>

              <div>
                <strong>{savedPlan.level}</strong>
                <span>Level</span>
              </div>

            </div>
          </div>

          <div className="wp-sidebar-heading">
            <h3>Training Schedule</h3>
            <span>{savedPlan.schedule.length} Sessions</span>
          </div>

          {savedPlan.schedule.map((day, index) => (
            <button
              type="button"
              key={`session-${index}`}
              className={
                selectedDay === index
                  ? "wp-session-card active"
                  : "wp-session-card"
              }
              onClick={() => setSelectedDay(index)}
            >
              <span>DAY {index + 1}</span>

              <h3>{getDayName(day, index)}</h3>

              <p>
                {day.exercises.length} Exercises
              </p>
            </button>
          ))}

          <button
            type="button"
            className="wp-remove-btn"
            onClick={removePlan}
          >
            Remove Training Plan
          </button>

        </aside>

        {/* MAIN CONTENT */}

        <section className="wp-main">

          <div className="wp-workout-heading">

            <div>
              <span className="wp-eyebrow">
                DAY {selectedDay + 1} / {savedPlan.schedule.length}
              </span>

              <h2>
                {activeWorkout?.name || "Rest Day"}
              </h2>

              <p>
                {activeWorkout
                  ? `${activeWorkout.exercises.length} exercises in this session`
                  : "No workout scheduled for this day."}
              </p>
            </div>

            <button
              type="button"
              className="wp-edit-btn"
              onClick={startNewPlan}
            >
              Change Program
            </button>

          </div>

          {/* EXERCISES */}

          {activeWorkout ? (
            <div className="wp-exercise-list">

              {activeWorkout.exercises.map((item, index) => {
                const exercise = getExerciseById(item.exerciseId);

                return (
                  <article
                    className="wp-exercise-card"
                    key={`${item.exerciseId}-${index}`}
                  >
                    <div className="wp-exercise-info">

                      <span>
                        EXERCISE {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3>
                        {exercise?.name || item.exerciseId}
                      </h3>

                      <p>
                        {exercise?.muscleGroup ||
                          exercise?.muscle ||
                          "Training"}
                      </p>

                    </div>

                    <div className="wp-exercise-settings">

                      <label>
                        Sets

                        <input
                          type="number"
                          min="1"
                          max="10"
                          value={item.sets}
                          onChange={(event) => {
                            const value = Math.min(
                              10,
                              Math.max(
                                1,
                                Number(event.target.value) || 1
                              )
                            );

                            updateExercise(index, "sets", value);
                          }}
                        />
                      </label>

                      <label>
                        Reps

                        <input
                          type="text"
                          value={item.reps}
                          onChange={(event) =>
                            updateExercise(
                              index,
                              "reps",
                              event.target.value
                            )
                          }
                        />
                      </label>

                      <label>
                        Rest (sec)

                        <input
                          type="number"
                          min="0"
                          value={item.rest}
                          onChange={(event) => {
                            const value = Math.max(
                              0,
                              Number(event.target.value) || 0
                            );

                            updateExercise(index, "rest", value);
                          }}
                        />
                      </label>

                    </div>
                  </article>
                );
              })}

            </div>
          ) : (
            <div className="wp-empty">
              This is a rest day. Recover and get ready for your next session.
            </div>
          )}

        </section>

      </div>

    </main>
  );
}

export default WorkoutPlanner;
