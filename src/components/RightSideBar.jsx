import React from "react";
import Typography from "@mui/material/Typography";
import IconWithMessage from "../common-components/IconWithMessage";
import AvatarWithName from "../common-components/AvatarWithName";
import { useSelector } from "react-redux";

export default function RightSideBar() {
  const themeMode = useSelector((state) => state.theme.mode);

  const data = [
    {
      avatarSrc: "/static/images/avatar/1.jpg",
      message: "You have a bug that needs to be fixed immediately in the project dashboard.",
      time: "Just now",
    },
    {
      avatarSrc: "/static/images/avatar/2.jpg",
      message: "New comment on your task.",
      time: "5 mins ago",
    },
    {
      avatarSrc: "/static/images/avatar/3.jpg",
      message: "Your report has been approved by the manager.",
      time: "10 mins ago",
    },
  ];

  return (
    <div
      className="rightSidebar"
      style={{
        backgroundColor: themeMode === "light" ? "#f9f9f9" : "#121212",
        color: themeMode === "light" ? "#000" : "#fff",
        minHeight: "100vh",
        padding: "10px",
        transition: "all 0.3s ease",
      }}
    >
      <div>
        <Typography>Notification</Typography>
        {data.map((item, index) => (
          <IconWithMessage
            key={index}
            avatarSrc={item.avatarSrc}
            message={item.message}
            time={item.time}
          />
        ))}
      </div>

      <div>
        <Typography>Activities</Typography>
        {data.map((item, index) => (
          <IconWithMessage
            key={index}
            avatarSrc={item.avatarSrc}
            message={item.message}
            time={item.time}
          />
        ))}
      </div>

      <div>
        <Typography>Contacts</Typography>
        {data.map((_, index) => (
          <AvatarWithName
            key={index}
            name="ByeWind"
            src="/static/images/avatar/1.jpg"
          />
        ))}
      </div>
    </div>
  );
}
