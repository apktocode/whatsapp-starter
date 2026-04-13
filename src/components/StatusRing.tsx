import React from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";

interface StatusRingProps {
  src?: string;
  name: string;
  seen?: boolean;
  isOwn?: boolean;
  size?: number;
  onClick?: () => void;
}

export const StatusRing: React.FC<StatusRingProps> = ({
  src,
  name,
  seen,
  isOwn,
  size = 56,
  onClick,
}) => {
  const ringColor = isOwn ? "#00A884" : seen ? "#3B4A54" : "#00A884";

  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 0.5,
        cursor: "pointer",
        minWidth: 70,
      }}
    >
      <Box
        sx={{
          width: size + 6,
          height: size + 6,
          borderRadius: "50%",
          border: `2.5px solid ${ringColor}`,
          padding: "2px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Avatar src={src} sx={{ width: size, height: size, bgcolor: "#2A3942" }}>
          {!src ? name[0] : null}
        </Avatar>
      </Box>
      <Typography
        sx={{
          fontSize: 12,
          color: "#E9EDEF",
          maxWidth: 64,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          textAlign: "center",
        }}
      >
        {isOwn ? "My Status" : name}
      </Typography>
    </Box>
  );
};