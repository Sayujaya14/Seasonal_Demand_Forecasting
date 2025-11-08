import React from "react";
import { useLocation,NavLink } from "react-router-dom";
import { Box } from "@mui/material";
import "./Sidebar.css"; // Ensure this file has styles for the sidebar

const Sidebar = () => {
  const location = useLocation(); // Get the current route
  const excludedRoutes = ["/LoginPage"]; // Define routes where the sidebar should not appear
 
  // Check if the current route is in the excluded list
  if (excludedRoutes.includes(location.pathname)) {
    return null; // Do not render the sidebar
  }
  return (
    <div className="sidebar">
      <h2>Inventory Management</h2>
      {/* Horizontal Line */}
      <Box
            sx={{
              height: "1px",
              backgroundColor: "#ddd",
              margin: "1vh 0",
            }}
          />
      <ul>
        <li>
          <NavLink to="/InventoryDashboard" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Inventory
          </NavLink>
        </li>
        <li>
          <NavLink to="/Category" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Category
          </NavLink>
        </li>
        <li>
          <NavLink to="/CPU" className={({ isActive }) => (isActive ? "active-link" : "")}>
        CPU
          </NavLink>
        </li>
        <li>
          <NavLink to="/MotherBoard" className={({ isActive }) => (isActive ? "active-link" : "")}>
            MotherBoard
          </NavLink>
        </li>
        <li>
          <NavLink to="/RAM" className={({ isActive }) => (isActive ? "active-link" : "")}>
        RAM
          </NavLink>
        </li>
        <li>
          <NavLink to="/Storage" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Storage
          </NavLink>
        </li>
        <li>
          <NavLink to="/VideoCard" className={({ isActive }) => (isActive ? "active-link" : "")}>
            VideoCard
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
