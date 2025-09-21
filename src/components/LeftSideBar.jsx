import React, { useState } from "react";
import AvatarWithName from "../common-components/AvatarWithName";
import Typography from "@mui/material/Typography";
import Accordion from "../common-components/Accordian";
import { useDispatch, useSelector } from "react-redux";
import { setActiveDashboard } from "../store/dashboardSlice";

export default function LeftSideBar() {
  const [activeTab, setActiveTab] = useState("favourite");
  const dispatch = useDispatch();

  // get theme mode from redux
  const themeMode = useSelector((state) => state.theme.mode);

  const pagesItems = [
    { title: "User Profile", content: ["Overview", "Projects", "Campaigns", "Documents", "Followers"] },
    { title: "Account", content: [] },
    { title: "Corporate", content: [] },
    { title: "Blog", content: [] },
    { title: "Social", content: [] },
  ];

  const dashBoardItems = [
    { title: "Default" },
    { title: "eCommerce" },
    { title: "Order List" },
    { title: "Projects" },
    { title: "Online Course" },
  ];

  return (
    <div
      className="leftSidebar"
      style={{
        backgroundColor: themeMode === "light" ? "#fafafa" : "#1e1e1e",
        color: themeMode === "light" ? "#000" : "#fff",
        minHeight: "100vh",
        padding: "10px",
        transition: "all 0.3s ease",
      }}
    >
      <div className="avatarWithName">
        <AvatarWithName name="ByeWind" src="/static/images/avatar/1.jpg" />
      </div>

      {/* Tabs */}
      <div className="tab">
        <div
          className="tabName"
          style={{ display: "flex", gap: "20px", cursor: "pointer" }}
        >
          <Typography
            onClick={() => setActiveTab("favourite")}
            style={{
              fontWeight: activeTab === "favourite" ? "bold" : "normal",
            }}
          >
            Favourite
          </Typography>
          <Typography
            onClick={() => setActiveTab("recent")}
            style={{
              fontWeight: activeTab === "recent" ? "bold" : "normal",
            }}
          >
            Recently
          </Typography>
        </div>

        {activeTab === "favourite" && (
          <div className="favTab">
            <Typography>AA</Typography>
            <Typography>BB</Typography>
          </div>
        )}
        {activeTab === "recent" && (
          <div className="recentTab">
            <Typography>CC</Typography>
            <Typography>DD</Typography>
          </div>
        )}
      </div>

      {/* Dashboards */}
      <div>
        <span>Dashboards</span>
        <div>
          {dashBoardItems.map((item) => (
            <div
              key={item.title}
              style={{ cursor: "pointer", padding: "8px",  fontWeight:
        item.title === "Default" || item.title === "Order List" || item.title === "eCommerce"
          ? "bold"
          : "normal", 

              }}
              onClick={() => dispatch(setActiveDashboard(item.title))}
            >
              {item.title}
            </div>
          ))}
        </div>
      </div>

      {/* Pages */}
      <div>
        <span>Pages</span>
        <Accordion items={pagesItems} />
      </div>
    </div>
  );
}
