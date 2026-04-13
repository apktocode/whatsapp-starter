import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";

interface ContactRowProps {
  name: string;
  subtitle?: string;
  avatarUrl?: string;
  avatarColor?: string;
  onClick?: () => void;
  actions?: React.ReactNode;
}

export const ContactRow: React.FC<ContactRowProps> = ({
  name,
  subtitle,
  avatarUrl,
  avatarColor,
  onClick,
  actions,
}) => {
  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        px: 2,
        py: 1.5,
        gap: 2,
        cursor: "pointer",
        "&:active": { bgcolor: "rgba(255,255,255,0.05)" },
        minHeight: 56,
      }}
    >
      <Avatar
        src={avatarUrl}
        sx={{ width: 46, height: 46, bgcolor: avatarColor || "#2A3942" }}
      >
        {!avatarUrl ? name[0] : null}
      </Avatar>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ color: "#E9EDEF", fontSize: 16, fontWeight: 500 }}>
          {name}
        </Typography>
        {subtitle && (
          <Typography sx={{ color: "#8696A0", fontSize: 13, mt: 0.2 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {actions}
    </Box>
  );
};