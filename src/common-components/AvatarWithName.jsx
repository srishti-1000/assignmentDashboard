import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

export default function AvatarWithName({
  name = "User",
  src = "",
  alt = "Avatar",
  direction = "row",
  spacing = 2,
  align = "center",
  className = ""
}) {
  return (
    <Stack
      direction={direction}
      spacing={spacing}
      alignItems={align}
      className={className}
    >
      <Avatar alt={alt} src={src} />
      <span className="avatarName">{name}</span>
    </Stack>
  );
}
