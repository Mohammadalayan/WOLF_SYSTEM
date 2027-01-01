
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./fitness.css";

const STORAGE_KEY = "wolf_training_plan";

/* ---------- Icons ---------- */

const Home = ({ active }) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#22e5ff" : "#9fb0c3"}
    strokeWidth="1.8"
    strokeLinejoin="round"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" />
  </svg>
);

const Dumbbell = ({ active }) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#22e5ff" : "#9fb0c3"}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M2 10v4M5 7v10M19 7v10M22 10v4M5 12h14M8 9v6M16 9v6" />
  </svg>
);

const Book = ({ active }) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#22e5ff" : "#9fb0c3"}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" />
  </svg>
);

const User = ({ active }) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill={active ? "#22e5ff" : "#9fb0c3"}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="11" />
    <circle cx="12" cy="9.5" r="3.6" fill="#0d1626" />
    <path
      d="M5.5 19c1.3-3 3.8-4.4 6.5-4.4s5.2 1.4 6.5 4.4A10.8 10.8 0 0 1 12 23a10.8 10.8 0 0 1-6.5-4z"
      fill="#0d1626"
    />
  </svg>
);

/* ---------- Saved Plan ---------- */

function readSavedPlan() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!parsed) return null;

    const plan = parsed.selectedProgram || parsed.program || parsed;

    if (!Array.isArray(plan.schedule)) return null;

    return plan;
  } catch (error) {
    console.error("BOTTOM NAV PLAN ERROR:", error);
    return null;
  }
}

/* ---------- Bottom Navigation ---------- */

export default function BottomNav() {
  const location = useLocation();

  const [hasSavedPlan, setHasSavedPlan] = useState(
    () => Boolean(readSavedPlan()?.schedule?.length)
  );

  useEffect(() => {
    function refreshPlan() {
      const plan = readSavedPlan();
      setHasSavedPlan(Boolean(plan?.schedule?.length));
    }

    refreshPlan();

    window.addEventListener("storage", refreshPlan);
    window.addEventListener("focus", refreshPlan);
    window.addEventListener("wolf:workout-updated", refreshPlan);

    return () => {
      window.removeEventListener("storage", refreshPlan);
      window.removeEventListener("focus", refreshPlan);
      window.removeEventListener("wolf:workout-updated", refreshPlan);
    };
  }, []);

  const isHome = location.pathname === "/";
  const isWorkout = location.pathname === "/workout";
  const isGuide = location.pathname === "/WorkoutPlanner";
  const isProfile = location.pathname === "/profile-setup";

  return (
    <nav className="fh-nav" aria-label="Main">

      <Link
        to="/"
        className="fh-tab"
        aria-current={isHome ? "page" : undefined}
      >
        <Home active={isHome} />
        <span className="fh-tab-label">Home</span>
      </Link>

      <Link
        to={hasSavedPlan ? "/workout" : "/WorkoutPlanner"}
        className="fh-tab"
        aria-current={isWorkout ? "page" : undefined}
      >
        <Dumbbell active={isWorkout} />
        <span className="fh-tab-label">Workout</span>
      </Link>

      <Link
        to="/WorkoutPlanner"
        className="fh-tab"
        aria-current={isGuide ? "page" : undefined}
      >
        <Book active={isGuide} />
        <span className="fh-tab-label">Guide</span>
      </Link>

      <Link
        to="/profile-setup"
        className="fh-tab"
        aria-current={isProfile ? "page" : undefined}
      >
        <User active={isProfile} />
        <span className="fh-tab-label">Profile</span>
      </Link>

    </nav>
  );
}
