import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface MessageBubbleProps {
  text: string;
  time: string;
  isOwn?: boolean;
  status?: "sent" | "delivered" | "read";
  senderName?: string;
  senderColor?: string;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  text,
  time,
  isOwn,
  status,
  senderName,
  senderColor,
}) => {
  const statusIcon = status === "read" ? "✓✓" : status === "delivered" ? "✓✓" : "✓";
  const statusColor = status === "read" ? "#53BDEB" : "#8696A0";

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: isOwn ? "flex-end" : "flex-start",
        mb: 0.5,
        px: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: isOwn ? "#005C4B" : "#1F2C34",
          borderRadius: isOwn
            ? "12px 12px 2px 12px"
            : "12px 12px 12px 2px",
          px: 1.5,
          py: 1,
          maxWidth: "75%",
          minWidth: 80,
        }}
      >
        {senderName && !isOwn && (
          <Typography
            sx={{ fontSize: 13, fontWeight: 700, color: senderColor || "#00A884", mb: 0.3 }}
          >
            {senderName}
          </Typography>
        )}
        <Typography sx={{ color: "#E9EDEF", fontSize: 15, lineHeight: 1.4 }}>
          {text}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", mt: 0.3, gap: 0.5 }}>
          <Typography sx={{ fontSize: 11, color: "#8696A0" }}>{time}</Typography>
          {isOwn && (
            <Typography sx={{ fontSize: 11, color: statusColor }}>{statusIcon}</Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
};