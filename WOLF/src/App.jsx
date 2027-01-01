
import React from "react";
import { Routes, Route } from "react-router-dom";
import MuscleGuide from "./MuscleGuide.jsx";
import Workout from "./WorkoutTimer.jsx";
import FitnessHome from "./FitnessHome.jsx";
import Apifetch from "./api.jsx";
import Auth from "./Auth.jsx";
import ProfileSetup from "./ProfileSetup.jsx";
import WorkoutPlanner from "./WorkoutPlanner.jsx";

import MainLayout from "./MainLayout.jsx";

function App() {
  return (
    <Routes>
      {/* Pages without navigation */}
      <Route path="/auth" element={<Auth />} />

      {/* Main application with global navigation */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<FitnessHome />} />
        <Route path="/ai" element={<Apifetch />} />
        <Route path="/muscle-guide" element={<MuscleGuide />} />
        <Route path="/workout" element={<Workout />} />
        <Route path="/WorkoutPlanner" element={<WorkoutPlanner />} />
              <Route path="/profile-setup" element={<ProfileSetup />} />

      </Route>
    </Routes>
  );
}

export default App;
