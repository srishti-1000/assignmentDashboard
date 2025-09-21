import React from "react";
import { Box, LinearProgress, Typography, Stack } from "@mui/material";

export default function LocationProgress({
  label = "",
  value = "",
  progress = 0, // 0 to 100
  color = "primary", // you can override color
}) {
  return (
    <Box sx={{ width: "100%", mb: 0 }}>

      <Stack direction="row" justifyContent="space-between">
        <Typography variant="body2">{label}</Typography>
        <Typography variant="body2" fontWeight="bold">
          {value}
        </Typography>
      </Stack>


      <LinearProgress
        variant="determinate"
        value={progress}
        color={color}
        sx={{
          height: 2,
          borderRadius: 4,
          mt: 1,
          backgroundColor: "#e0e0e0",
        }}
      />
    </Box>
  );
}
