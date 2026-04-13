import React from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";

interface UserAvatarProps {
  src?: string;
  name?: string;
  size?: number;
  online?: boolean;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  src,
  name,
  size = 40,
  online,
}) => {
  return (
    <Box sx={{ position: "relative", display: "inline-flex" }}>
      <Avatar src={src} sx={{ width: size, height: size, bgcolor: "#2A3942" }}>
        {!src && name ? name[0].toUpperCase() : null}
      </Avatar>
      {online && (
        <Box
          sx={{
            position: "absolute",
            bottom: 1,
            right: 1,
            width: size * 0.28,
            height: size * 0.28,
            bgcolor: "#00A884",
            borderRadius: "50%",
            border: "2px solid #111B21",
          }}
        />
      )}
    </Box>
  );
};