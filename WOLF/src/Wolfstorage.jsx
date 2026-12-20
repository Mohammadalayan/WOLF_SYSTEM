
 // Wolfstorage.jsx
 // Unified storage for Food Tracker and Workout System

const OLD_KEY = "wolf_daily_log";
const WORKOUT_KEY = "wolf_workout_log";
const WORKOUT_SESSIONS_KEY = "wolf_workout_sessions";
const PROGRAM_PROGRESS_KEY = "wolf_program_progress";

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const getLocalDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const createId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};

const notifyWorkoutUpdate = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("wolf:workout-updated"));
  }
};

const readJSON = (key, fallback = []) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error(`Failed to read ${key}:`, error);
    return fallback;
  }
};

const writeJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Failed to save ${key}:`, error);
    return false;
  }
};

// --------------------------------------------------
// FOOD STORAGE
// --------------------------------------------------

export const todayKey = () => `wolf_log_${getLocalDate()}`;

export function loadTodayLog() {
  try {
    const raw = localStorage.getItem(todayKey());

    if (raw) return JSON.parse(raw);

    const old = localStorage.getItem(OLD_KEY);

    if (old) {
      const today = new Date().toDateString();

      return JSON.parse(old).filter(
        (item) => new Date(item.id).toDateString() === today
      );
    }
  } catch (error) {
    console.error("Failed to load food log:", error);
  }

  return [];
}

export function saveTodayLog(log) {
  try {
    localStorage.setItem(todayKey(), JSON.stringify(log));
  } catch (error) {
    console.error("Failed to save food log:", error);
  }
}

export function getTodayTotals(log = loadTodayLog()) {
  const sum = (key) =>
    log.reduce((total, item) => total + (Number(item[key]) || 0), 0);

  return {
    calories: Math.round(sum("calories")),
    protein: Number(sum("protein").toFixed(1)),
    carbs: Number(sum("carbs").toFixed(1)),
    fat: Number(sum("fat").toFixed(1)),
  };
}

// --------------------------------------------------
// WORKOUT LOG STORAGE
// --------------------------------------------------

export function loadWorkoutLog() {
  return readJSON(WORKOUT_KEY, []);
}

export function saveWorkoutLog(log) {
  writeJSON(WORKOUT_KEY, log);
  notifyWorkoutUpdate();
}

// --------------------------------------------------
// WORKOUT SESSION STORAGE
// --------------------------------------------------

export function loadWorkoutSessions() {
  return readJSON(WORKOUT_SESSIONS_KEY, []);
}

function saveWorkoutSessions(sessions) {
  writeJSON(WORKOUT_SESSIONS_KEY, sessions);
  notifyWorkoutUpdate();
}

export function getWorkoutSessions() {
  return [...loadWorkoutSessions()].sort(
    (a, b) => new Date(b.startedAt) - new Date(a.startedAt)
  );
}

export function getActiveWorkoutSession() {
  return loadWorkoutSessions().find(
    (session) => session.status === "active"
  ) || null;
}

// Start a planned workout session.
// An unfinished session for the same program is resumed.
export function startWorkoutSession({
  programId,
  dayIndex,
  dayNumber,
  dayName,
  scheduleLength = 0,
  plannedExercises = [],
} = {}) {
  if (!programId) {
    throw new Error("A programId is required to start a planned workout.");
  }

  const sessions = loadWorkoutSessions();

  const existingSession = sessions.find(
    (session) =>
      session.status === "active" &&
      session.programId === programId
  );

  if (existingSession) {
    return existingSession;
  }

  const activeSession = sessions.find(
    (session) => session.status === "active"
  );

  if (activeSession) {
    throw new Error(
      "You already have an unfinished workout. Finish it before starting another."
    );
  }

  const session = {
    id: createId(),
    programId,
    dayIndex: Number(dayIndex) || 0,
    dayNumber: Number(dayNumber) || (Number(dayIndex) || 0) + 1,
    dayName: dayName || `Day ${(Number(dayIndex) || 0) + 1}`,
    scheduleLength: Number(scheduleLength) || 0,

    plannedExercises: plannedExercises.map((exercise) => ({
      ...exercise,
    })),

    startedAt: new Date().toISOString(),
    endedAt: null,
    date: getLocalDate(),
    status: "active",
    completed: false,
  };

  saveWorkoutSessions([...sessions, session]);

  return session;
}

// Finish a session and advance to the next program day.
// Repeated calls will not advance the program twice.
export function finishWorkoutSession(sessionId) {
  if (!sessionId) return null;

  const sessions = loadWorkoutSessions();

  const sessionIndex = sessions.findIndex(
    (item) => item.id === sessionId
  );

  if (sessionIndex === -1) return null;

  const session = sessions[sessionIndex];

  if (session.status === "completed") {
    return session;
  }

  const completedSession = {
    ...session,
    status: "completed",
    completed: true,
    endedAt: new Date().toISOString(),
  };

  const updatedSessions = [...sessions];
  updatedSessions[sessionIndex] = completedSession;

  saveWorkoutSessions(updatedSessions);

  // Advance only after successful completion.
  const progress = readJSON(PROGRAM_PROGRESS_KEY, {});

  const currentProgress = progress[session.programId] || {
    nextDayIndex: 0,
    completedSessions: 0,
  };

  const scheduleLength = Number(session.scheduleLength) || 0;

  const nextDayIndex = scheduleLength > 0
    ? (Number(session.dayIndex) + 1) % scheduleLength
    : Number(session.dayIndex) + 1;

  progress[session.programId] = {
    nextDayIndex,
    completedSessions: currentProgress.completedSessions + 1,
    lastCompletedAt: completedSession.endedAt,
  };

  writeJSON(PROGRAM_PROGRESS_KEY, progress);
  notifyWorkoutUpdate();

  return completedSession;
}

// Get the current program day.
export function getProgramProgress(programId, scheduleLength = 0) {
  if (!programId) {
    return {
      nextDayIndex: 0,
      completedSessions: 0,
      activeSession: null,
    };
  }

  const progress = readJSON(PROGRAM_PROGRESS_KEY, {});

  const savedProgress = progress[programId] || {
    nextDayIndex: 0,
    completedSessions: 0,
  };

  const activeSession = loadWorkoutSessions().find(
    (session) =>
      session.status === "active" &&
      session.programId === programId
  ) || null;

  const length = Number(scheduleLength);

  let nextDayIndex = Number(savedProgress.nextDayIndex) || 0;

  if (length > 0) {
    nextDayIndex = nextDayIndex % length;
  }

  // Resume the active session before selecting a new day.
  if (activeSession) {
    nextDayIndex = activeSession.dayIndex;
  }

  return {
    nextDayIndex,
    completedSessions: Number(savedProgress.completedSessions) || 0,
    activeSession,
  };
}

// --------------------------------------------------
// WORKOUT SET STORAGE
// --------------------------------------------------

// Supports old and new saveWorkoutSet calls.
export function saveWorkoutSet({
  exercise,
  exerciseId = null,
  muscle,
  weight,
  reps,
  sessionId = null,
  setNumber = null,
  isExtra = false,
  rpe = null,
}) {
  const log = loadWorkoutLog();

  const numericWeight = Number(weight) || 0;
  const numericReps = Number(reps) || 0;

  const newSet = {
    id: createId(),
    sessionId,
    exerciseId,
    exercise,
    muscle,
    weight: numericWeight,
    reps: numericReps,
    volume: numericWeight * numericReps,
    setNumber: setNumber === null ? null : Number(setNumber),
    isExtra: Boolean(isExtra),
    rpe: rpe === null || rpe === "" ? null : Number(rpe),
    completed: true,
    date: getLocalDate(),
    createdAt: new Date().toISOString(),
  };

  const updatedLog = [...log, newSet];

  writeJSON(WORKOUT_KEY, updatedLog);
  notifyWorkoutUpdate();

  return newSet;
}

// --------------------------------------------------
// WORKOUT QUERIES
// --------------------------------------------------

export function getTodayWorkoutSets() {
  const today = getLocalDate();

  return loadWorkoutLog().filter(
    (set) => set.date === today
  );
}

export function getTodayWorkoutVolume() {
  return getTodayWorkoutSets().reduce(
    (total, set) =>
      total +
      (Number(set.weight) || 0) * (Number(set.reps) || 0),
    0
  );
}

export function getTodayCompletedSets() {
  return getTodayWorkoutSets().filter(
    (set) => set.completed !== false
  ).length;
}

export function getWorkoutHistory() {
  return [...loadWorkoutLog()].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
}

export function getSetsForSession(sessionId) {
  if (!sessionId) return [];

  return loadWorkoutLog().filter(
    (set) => set.sessionId === sessionId
  );
}

export function getSessionVolume(sessionId) {
  return getSetsForSession(sessionId).reduce(
    (total, set) =>
      total +
      (Number(set.weight) || 0) * (Number(set.reps) || 0),
    0
  );
}
