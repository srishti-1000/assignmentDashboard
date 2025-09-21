import React from "react";
import { Stack, Typography } from "@mui/material";

export default function NameWithIcon({
  name = "",
  icon = null,          // optional icon
  items = [],           // optional array of items
  direction = "column", // render list vertically by default
  spacing = 1,
  align = "flex-start",
  className = "",
}) {
  // If items array is provided, render the list
  if (items.length > 0) {
    return (
      <Stack direction={direction} spacing={spacing} alignItems={align} className={className}>
        {items.map((item, index) => (
          <Stack key={index} direction="row" spacing={1} alignItems="center">
            {icon && icon}
            <Typography>{item.title}</Typography>
          </Stack>
        ))}
      </Stack>
    );
  }

  // Otherwise render single name
  return (
    <Stack direction={direction} spacing={spacing} alignItems={align} className={className}>
      {icon && icon}
      <Typography>{name}</Typography>
    </Stack>
  );
}
