import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import FaceIcon from "@mui/icons-material/Face";
import { useState } from "react";
import { alpha } from "@mui/material/styles";

const POSES = [
  { id: 1, label: "Standing", emoji: "🧍", color: "#7C4DFF" },
  { id: 2, label: "Waving", emoji: "👋", color: "#00BCD4" },
  { id: 3, label: "Thumbs up", emoji: "👍", color: "#4CAF50" },
  { id: 4, label: "Peace", emoji: "✌️", color: "#FF9800" },
  { id: 5, label: "Crossed arms", emoji: "🤗", color: "#E91E63" },
];

export default function AvatarEditorScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [selectedPose, setSelectedPose] = useState(2);
  const [flipped, setFlipped] = useState(false);

  const currentPose = POSES.find((p) => p.id === selectedPose) || POSES[1];

  const handleFlip = () => setFlipped((f) => !f);

  const handleSave = () => navigate("MyProfileScreen");

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default", color: "text.primary" }}>
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "center", px: 1, pt: 2, pb: 1, bgcolor: "background.paper" }}>
        <IconButton onClick={() => navigate("MyProfileScreen")} sx={{ color: "text.primary", mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 600 }}>
          Avatar
        </Typography>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", px: 2, py: 3 }}>
        {/* Animated Profile Preview */}
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 2, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
          Tap the avatar to flip
        </Typography>
        <Box
          onClick={handleFlip}
          sx={{
            cursor: "pointer",
            width: 140,
            height: 140,
            borderRadius: "50%",
            overflow: "hidden",
            border: "3px solid",
            borderColor: "primary.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: flipped ? alpha(currentPose.color, 0.2) : "transparent",
            transition: "background-color 0.4s ease",
            mb: 3,
          }}
        >
          {flipped ? (
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Typography sx={{ fontSize: 56 }}>{currentPose.emoji}</Typography>
            </Box>
          ) : (
            <Avatar
              src="https://picsum.photos/200/200?grayscale&random=42"
              sx={{ width: 134, height: 134 }}
            />
          )}
        </Box>

        {/* Pose Label */}
        <Typography variant="body1" sx={{ color: "text.primary", mb: 2, fontWeight: 600, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
          {currentPose.label} Pose
        </Typography>

        {/* Pose Selection */}
        <Typography variant="caption" sx={{ color: "text.secondary", mb: 1.5, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", alignSelf: "flex-start" }}>
          Choose a pose
        </Typography>
        <Box sx={{ display: "flex", gap: 1.5, overflowX: "auto", width: "100%", pb: 1, mb: 3 }}>
          {POSES.map((pose) => (
            <Box
              key={pose.id}
              onClick={() => { setSelectedPose(pose.id); setFlipped(true); }}
              sx={{
                flexShrink: 0,
                width: 72,
                height: 72,
                borderRadius: "50%",
                bgcolor: alpha(pose.color, 0.15),
                border: selectedPose === pose.id ? `3px solid ${pose.color}` : "3px solid transparent",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "border 0.2s",
              }}
            >
              <Typography sx={{ fontSize: 32 }}>{pose.emoji}</Typography>
            </Box>
          ))}
        </Box>

        {/* Photo Options */}
        <Box sx={{ width: "100%", bgcolor: "background.paper", borderRadius: 2, overflow: "hidden", mb: 2 }}>
          <Box
            onClick={() => navigate("MyProfileScreen")}
            sx={{ display: "flex", alignItems: "center", gap: 2, px: 2, py: 1.5, cursor: "pointer", minHeight: 56, "&:hover": { bgcolor: alpha("#fff", 0.05) } }}
          >
            <PhotoCameraIcon sx={{ color: "text.secondary" }} />
            <Typography sx={{ fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>Take photo</Typography>
          </Box>
          <Box sx={{ height: 1, bgcolor: "divider", ml: 7 }} />
          <Box
            onClick={() => navigate("MediaPickerScreen")}
            sx={{ display: "flex", alignItems: "center", gap: 2, px: 2, py: 1.5, cursor: "pointer", minHeight: 56, "&:hover": { bgcolor: alpha("#fff", 0.05) } }}
          >
            <PhotoLibraryIcon sx={{ color: "text.secondary" }} />
            <Typography sx={{ fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>Choose from gallery</Typography>
          </Box>
          <Box sx={{ height: 1, bgcolor: "divider", ml: 7 }} />
          <Box
            onClick={() => navigate("MyProfileScreen")}
            sx={{ display: "flex", alignItems: "center", gap: 2, px: 2, py: 1.5, cursor: "pointer", minHeight: 56, "&:hover": { bgcolor: alpha("#fff", 0.05) } }}
          >
            <DeleteOutlineIcon sx={{ color: "#f44336" }} />
            <Typography sx={{ color: "#f44336", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>Remove photo</Typography>
          </Box>
        </Box>

        {/* Avatar Info Chip */}
        <Chip
          icon={<FaceIcon />}
          label="Avatar feature enabled"
          size="small"
          sx={{ mb: 3, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
        />

        {/* Save Button */}
        <Button
          fullWidth
          variant="contained"
          onClick={handleSave}
          sx={{
            py: 1.5,
            borderRadius: 3,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            textTransform: "none",
            fontWeight: 600,
            fontSize: 16,
            bgcolor: "primary.main",
          }}
        >
          Save as profile picture
        </Button>
      </Box>
    </Box>
  );
}