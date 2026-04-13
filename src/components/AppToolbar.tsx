import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Box from "@mui/material/Box";

interface AppToolbarProps {
  title: string;
  onBack?: () => void;
  actions?: React.ReactNode;
  subtitle?: string;
}

export const AppToolbar: React.FC<AppToolbarProps> = ({
  title,
  onBack,
  actions,
  subtitle,
}) => {
  return (
    <AppBar position="static" sx={{ bgcolor: "#1F2C34", boxShadow: "none" }}>
      <Toolbar sx={{ minHeight: 56, px: 1 }}>
        {onBack && (
          <IconButton onClick={onBack} sx={{ color: "#E9EDEF", mr: 0.5 }}>
            <ArrowBackIcon />
          </IconButton>
        )}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="h6"
            sx={{
              color: "#E9EDEF",
              fontWeight: 700,
              fontSize: 19,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography sx={{ color: "#8696A0", fontSize: 13 }}>
              {subtitle}
            </Typography>
          )}
        </Box>
        {actions && <Box sx={{ display: "flex", alignItems: "center" }}>{actions}</Box>}
      </Toolbar>
    </AppBar>
  );
};