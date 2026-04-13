import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";

interface SettingsRowProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  trailing?: React.ReactNode;
  onClick?: () => void;
}

export const SettingsRow: React.FC<SettingsRowProps> = ({
  icon,
  title,
  subtitle,
  trailing,
  onClick,
}) => {
  return (
    <ListItem
      onClick={onClick}
      sx={{
        px: 2,
        py: 1.5,
        cursor: onClick ? "pointer" : "default",
        "&:hover": onClick ? { bgcolor: "action.hover" } : {},
        minHeight: 56,
      }}
    >
      {icon && (
        <ListItemIcon sx={{ minWidth: 44, color: "text.secondary" }}>
          {icon}
        </ListItemIcon>
      )}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="body1" noWrap>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary" noWrap>
            {subtitle}
          </Typography>
        )}
      </Box>
      {trailing && (
        <Box sx={{ ml: 1, display: "flex", alignItems: "center" }}>
          {trailing}
        </Box>
      )}
    </ListItem>
  );
};