import React from "react";
import { Typography, Stack } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";

export default function StatCard({
  title = "Name",
  value = "0",
  percentage = "0%",
  trend = "up", // "up" or "down"
  className = "",
}) {
  const isUp = trend === "up";

  return (
    <div className={`stat-card ${className}`} style={{ padding: "12px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <Typography variant="subtitle2" color="text.secondary">
        {title}
      </Typography>
      <Stack direction="row" spacing={1} alignItems="center" className="cardNumbers" mt={1}>
        <Typography variant="h6">{value}</Typography>
        <Typography
          variant="body2"

        >
          {percentage}
        </Typography>
        {isUp ? (
          <TrendingUpIcon fontSize="small" />
        ) : (
          <TrendingDownIcon fontSize="small" />
        )}
      </Stack>
    </div>
  );
}
