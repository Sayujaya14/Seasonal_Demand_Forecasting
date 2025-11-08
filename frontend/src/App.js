import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard1 from "./pages/Dashboard1";
import Dashboard2 from "./pages/Dashboard2";
import Dashboard3 from "./pages/Dashboard3";
import Dashboard4 from "./pages/Dashboard4";
import Dashboard5 from "./pages/Dashboard5";
import Dashboard6 from "./pages/Dashboard6";
import Dashboard7 from "./pages/Dashboard7";
import LoginPage from "./pages/LoginPage";
import "./App.css";

const App = () => {
  return (
    <Router>
      <div style={{ display: "flex" ,
        // backgroundColor:"#F6F6F6"
        }}>
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div style={{ flex: 1, padding: "1vh 1vw" }}>
          <Routes>
            <Route path="/" element={<Navigate to="/LoginPage" />} />
            <Route path="/LoginPage" element={<LoginPage/>} />
            {/* <Route path="/" element={<Navigate to="/InventoryDashboard" />} /> */}
            <Route path="/InventoryDashboard" element={<Dashboard1 />} />
            <Route path="/Category" element={<Dashboard2 />} />
            <Route path="/CPU" element={<Dashboard3 />} />
            <Route path="/MotherBoard" element={<Dashboard4 />} />
            <Route path="/RAM" element={<Dashboard5 />} />
            <Route path="/Storage" element={<Dashboard6 />} />
            <Route path="/VideoCard" element={<Dashboard7 />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
