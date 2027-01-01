
import React from "react";
import { Outlet } from "react-router-dom";
import BottomNav from "./BottomNav.jsx";
import "./fitness.css";

export default function MainLayout() {
  return (
    <div className="wolf-app-layout">
      <Outlet />
      <BottomNav />
    </div>
  );
}
