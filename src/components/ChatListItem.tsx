import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Badge from "@mui/material/Badge";
import { alpha } from "@mui/material/styles";

interface ChatListItemProps {
  name: string;
  preview: string;
  time: string;
  unreadCount?: number;
  avatarUrl?: string;
  avatarEmoji?: string;
  muted?: boolean;
  pinned?: boolean;
  draft?: boolean;
  selected?: boolean;
  selectionMode?: boolean;
  onClick?: () => void;
  onLongPress?: () => void;
}

export const ChatListItem: React.FC<ChatListItemProps> = ({
  name,
  preview,
  time,
  unreadCount,
  avatarUrl,
  avatarEmoji,
  muted,
  pinned,
  draft,
  selected,
  selectionMode,
  onClick,
  onLongPress,
}) => {
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onLongPress?.();
  };

  return (
    <Box
      onClick={onClick}
      onContextMenu={handleContextMenu}
      sx={{
        display: "flex",
        alignItems: "center",
        px: 2,
        py: 1.5,
        cursor: "pointer",
        bgcolor: selected ? alpha("#00A884", 0.15) : "transparent",
        "&:active": { bgcolor: alpha("#00A884", 0.1) },
        minHeight: 72,
        gap: 2,
      }}
    >
      {selectionMode && (
        <Box
          sx={{
            width: 24,
            height: 24,
            borderRadius: "50%",
            border: selected ? "none" : "2px solid #8696A0",
            bgcolor: selected ? "#00A884" : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {selected && (
            <Typography sx={{ color: "#fff", fontSize: 14, fontWeight: 700 }}>
              ✓
            </Typography>
          )}
        </Box>
      )}
      <Badge
        overlap="circular"
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        badgeContent={
          unreadCount && unreadCount > 0 ? (
            <Box
              sx={{
                bgcolor: "#00A884",
                color: "#fff",
                borderRadius: "50%",
                width: 20,
                height: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </Box>
          ) : null
        }
      >
        <Avatar
          src={avatarUrl}
          sx={{ width: 50, height: 50, bgcolor: "#2A3942", fontSize: 22 }}
        >
          {avatarEmoji || name[0]}
        </Avatar>
      </Badge>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, minWidth: 0 }}>
            {pinned && (
              <Typography sx={{ fontSize: 12, color: "#8696A0" }}>📌</Typography>
            )}
            <Typography
              sx={{
                fontWeight: 600,
                color: "#E9EDEF",
                fontSize: 16,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {name}
            </Typography>
          </Box>
          <Typography
            sx={{
              fontSize: 12,
              color: unreadCount ? "#00A884" : "#8696A0",
              flexShrink: 0,
              ml: 1,
            }}
          >
            {time}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", minWidth: 0, flex: 1 }}>
            {draft && (
              <Typography sx={{ color: "#EB5545", fontSize: 14, mr: 0.5, flexShrink: 0 }}>
                Draft:
              </Typography>
            )}
            <Typography
              sx={{
                fontSize: 14,
                color: "#8696A0",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {preview}
            </Typography>
          </Box>
          {muted && (
            <Typography sx={{ fontSize: 14, color: "#8696A0", ml: 1, flexShrink: 0 }}>
              🔇
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
};