import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

interface MediaThumbnailProps {
  src: string;
  type?: "image" | "video";
  duration?: string;
  onClick?: () => void;
  size?: number;
}

export const MediaThumbnail: React.FC<MediaThumbnailProps> = ({
  src,
  type = "image",
  duration,
  onClick,
  size = 100,
}) => {
  return (
    <Box
      onClick={onClick}
      sx={{
        width: size,
        height: size,
        borderRadius: 1,
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      <Box
        component="img"
        src={src}
        sx={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      {type === "video" && (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "rgba(0,0,0,0.3)",
          }}
        >
          <PlayArrowIcon sx={{ color: "#fff", fontSize: 28 }} />
          {duration && (
            <Typography
              sx={{
                position: "absolute",
                bottom: 4,
                right: 4,
                color: "#fff",
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              {duration}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};