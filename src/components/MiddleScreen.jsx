import React from "react";
import Ecommerce from "./Ecommerce/Ecommerce";
import { Typography } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import Projects from "./Projects/Projects";
import OrderList from "./OrderList/OrderList";
import { toggleTheme } from "../store/themeSlice";

export default function MiddleScreen({ setShowLeftSidebar, setShowRightSidebar }) {
  const activeDashboard = useSelector((state) => state.dashboard.activeDashboard);
  const themeMode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  const renderComponent = () => {
    switch (activeDashboard) {
      case "eCommerce":
        return <Ecommerce />;
         case "Default":
        return <Ecommerce />;
      case "Projects":
        return <Projects />;
      case "Order List":
        return <OrderList />;
      default:
        return <Typography>Default Dashboard</Typography>;
    }
  };

  return (
    <div
      className="middleScreen"
      style={{
        backgroundColor: themeMode === "light" ? "#fff" : "#121212",
        color: themeMode === "light" ? "#000" : "#fff",
        minHeight: "100vh",
        transition: "all 0.3s ease",
      }}
    >
      {/* Navbar stays constant */}
      <div
        className="navBar"
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "10px 20px",
          backgroundColor: themeMode === "light" ? "#f0f0f0" : "#1e1e1e",
        }}
      >
        <div className="leftNavbar">
          <button onClick={() => setShowLeftSidebar((prev) => !prev)}>Toggle Left</button>
          <button>Star</button>
          <Typography>Dashboard / {activeDashboard}</Typography>
        </div>

        <div className="rightNavbar" style={{ display: "flex", gap: "10px" }}>
          <button onClick={() => setShowRightSidebar((prev) => !prev)}>Toggle Right</button>

          {/* Light / Dark Mode Toggle */}
          <button onClick={() => dispatch(toggleTheme())}>
            {themeMode === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </div>

      <div className="middleScreenComp">{renderComponent()}</div>
    </div>
  );
}
