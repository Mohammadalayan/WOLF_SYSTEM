import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Workout from './WorkoutTimer.jsx';
import FitnessHome from './FitnessHome.jsx';
import Apifetch from './api.jsx';
import Auth from './Auth.jsx';
import ProfileSetup from './ProfileSetup.jsx';
import WorkoutPlanner from './WorkoutPlanner.jsx';
function App() {
  return (
    <Routes>
      <Route path="/" element={<FitnessHome />} />
      <Route path="/ai" element={<Apifetch />} />
      <Route path="/workout" element={<Workout />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/profile-setup" element={<ProfileSetup />} />
      <Route path='/WorkoutPlanner' element={<WorkoutPlanner/>}/>
    </Routes>
  );
}

export default App;