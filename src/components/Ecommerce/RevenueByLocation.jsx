import React from "react";
import { Typography, Box } from "@mui/material";
import { WorldMap } from "react-svg-worldmap";
import LocationProgress from "../../common-components/LocationProgress";

const locations = [
  { country: "US", name: "New York", value: 72 },
  { country: "US", name: "San Francisco", value: 55 },
  { country: "AU", name: "Sydney", value: 90 },
  { country: "SG", name: "Singapore", value: 90 },
];

export default function RevenueByLocation() {
  const worldMapData = locations.map(({ country, value }) => ({ country, value }));

  return (
    <Box sx={{ width: "100%" }}>
      <Typography variant="h6" gutterBottom>
        Revenue By Location
      </Typography>

      <WorldMap
        color="blue"
        size="md"
        value-suffix="k"
        data={worldMapData}
      />

      <Box sx={{ mt: 3 }}>
        {locations.map(({ name, value }) => (
          <LocationProgress
            key={name}
            label={name}
            value={`${value}k`}
            progress={value}
          />
        ))}
      </Box>
    </Box>
  );
}
