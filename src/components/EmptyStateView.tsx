import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface EmptyStateViewProps {
  emoji?: string;
  title: string;
  subtitle?: string;
}

export const EmptyStateView: React.FC<EmptyStateViewProps> = ({
  emoji,
  title,
  subtitle,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        py: 8,
        px: 4,
        gap: 1.5,
      }}
    >
      {emoji && (
        <Typography sx={{ fontSize: 48, mb: 1 }}>{emoji}</Typography>
      )}
      <Typography
        sx={{
          color: "#E9EDEF",
          fontSize: 18,
          fontWeight: 600,
          textAlign: "center",
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          sx={{
            color: "#8696A0",
            fontSize: 14,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};