import React from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import { Box, Typography, Stack } from "@mui/material";

export default function DonutChart({
  data = [],
  width = 200,
  height = 200,
  innerRadius = 0, // for donut chart
}) {
  // Default colors for slices
  const defaultColors = ["#1976d2", "#dc004e", "#ffa000", "#00c853", "#9c27b0", "#ff5722"];

  // Assign color to each data point based on index
  const coloredData = data.map((item, index) => ({
    ...item,
    color: item.color || defaultColors[index % defaultColors.length],
  }));

  return (
    <Box sx={{ width, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* Pie / Donut chart */}
      <Box sx={{ width, height, display: "flex", justifyContent: "center", alignItems: "center" }}>
        <PieChart series={[{ data: coloredData, innerRadius }]} width={width} height={height} />
      </Box>

      {/* Labels and Amounts */}
      <Stack direction="column" spacing={1} sx={{ mt: 2, width: "100%" }}>
        {coloredData.map((item) => (
          <Stack
            key={item.label}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ px: 1 }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Box sx={{ width: 12, height: 12, bgcolor: item.color, borderRadius: 0.5 }} />
              <Typography variant="body2">{item.label}</Typography>
            </Stack>
            <Typography variant="body2">{item.value}</Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
