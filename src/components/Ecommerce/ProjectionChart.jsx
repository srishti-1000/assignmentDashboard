import * as React from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { legendClasses } from "@mui/x-charts/ChartsLegend";
import {
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Stack,
  Typography,
} from "@mui/material";

export default function ProjectionChart({
  xAxisData = ["page A", "page B", "page C", "page D", "page E"],
  seriesData = [
    { data: [2, 5, 3, 4, 1], stack: "1", label: "Series x" },
    { data: [1, 2, 1, 2, 1], stack: "1", label: "Series y" },
  ],
  height = 300,
}) {

  const chartParams = {
    xAxis: [{ data: xAxisData }],
    series: seriesData,
    margin: { right: 10 },
    sx: {
      [`& .${legendClasses.root}`]: {
        display: "none",
      },
    },
    height,
  };

  return (
    <>
    <Typography>Projections and Actuals</Typography>
    <Stack
      direction={{ xs: "column", md: "row" }}
      sx={{ width: "100%", m: 2 }}
      spacing={2}
    >
      <div style={{ flexGrow: 1 }}>
        <BarChart {...chartParams} />
      </div>
    </Stack>
    </>
  );
}
