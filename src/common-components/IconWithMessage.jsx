import React from "react";
import { Stack, Typography, Avatar } from "@mui/material";

export default function IconWithMessage({
  avatarSrc = "",        // avatar image URL
  message = "",          // message string
  time = "",             // time string
  maxLength = 40,        // max chars before truncating
  direction = "row",     // layout direction
  spacing = 1,           // space between avatar and text
  className = "",
}) {
  // Truncate message if longer than maxLength
  const displayMessage =
    message.length > maxLength ? message.slice(0, maxLength) + "..." : message;

  return (
    <Stack direction={direction} spacing={spacing} alignItems="flex-start" className={className}>
      <Avatar src={avatarSrc} alt="Avatar" sx={{ width: 40, height: 40 }} />
      <Stack spacing={0.5}>
        <Typography variant="body2" sx={{ wordBreak: "break-word" }}>
          {displayMessage}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {time}
        </Typography>
      </Stack>
    </Stack>
  );
}
