import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Avatar from "@mui/material/Avatar";
import { useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";

const ProfileSetupScreen = ({ navigate }: { navigate: (screen: string) => void }) => {
  const [name, setName] = useState("");
  const [about, setAbout] = useState("Hey there! I am using WhatsApp.");
  const [avatarUrl] = useState("https://picsum.photos/200/200?random=99");

  const handleSave = () => {
    if (name.trim()) {
      navigate("HomeScreen");
    }
  };

  return (
    <Box sx={{ minHeight: "100dvh", bgcolor: "#111B21", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#1F2C34" }}>
        <Toolbar>
          <IconButton edge="start" onClick={() => navigate("OTPScreen")} sx={{ color: "#E9EDEF", mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography
            variant="h6"
            sx={{
              color: "#E9EDEF",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 600,
              flex: 1,
              fontSize: 18,
            }}
          >
            Profile info
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, px: 3, py: 4, display: "flex", flexDirection: "column" }}>
        <Stack spacing={4} alignItems="center">
          {/* Instructions */}
          <Typography
            variant="body2"
            sx={{
              color: "#8696A0",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              textAlign: "center",
              lineHeight: 1.6,
              fontSize: 14,
            }}
          >
            Please provide your name and an optional profile photo
          </Typography>

          {/* Profile photo */}
          <Box sx={{ position: "relative" }}>
            <Avatar
              src={avatarUrl}
              sx={{
                width: 120,
                height: 120,
                border: "3px solid #2A3942",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: 4,
                right: 4,
                width: 36,
                height: 36,
                borderRadius: "50%",
                bgcolor: "#00A884",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                "&:hover": { bgcolor: "#00C49A" },
              }}
              onClick={() => navigate("AvatarEditorScreen")}
            >
              <CameraAltIcon sx={{ fontSize: 18, color: "#111B21" }} />
            </Box>
          </Box>

          {/* Name field */}
          <Box sx={{ width: "100%" }}>
            <Typography
              variant="caption"
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: 1,
                display: "block",
                mb: 1,
              }}
            >
              Your name
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                borderBottom: "2px solid",
                borderColor: name ? "#00A884" : "#2A3942",
                pb: 1,
                gap: 1,
              }}
            >
              <TextField
                value={name}
                onChange={(e) => setName(e.target.value.slice(0, 25))}
                placeholder="Enter your name"
                variant="standard"
                fullWidth
                InputProps={{
                  disableUnderline: true,
                  style: {
                    color: "#E9EDEF",
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    fontSize: 18,
                  },
                }}
                sx={{
                  "& .MuiInputBase-input::placeholder": { color: "#8696A0" },
                }}
              />
              <IconButton sx={{ color: "#8696A0", p: 0.5 }}>
                <EmojiEmotionsIcon />
              </IconButton>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 0.5 }}>
              <Typography
                variant="caption"
                sx={{
                  color: "#8696A0",
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  fontSize: 12,
                }}
              >
                {name.length}/25
              </Typography>
            </Box>
          </Box>

          {/* About field */}
          <Box sx={{ width: "100%" }}>
            <Typography
              variant="caption"
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: 1,
                display: "block",
                mb: 1,
              }}
            >
              About
            </Typography>
            <Box
              sx={{
                borderBottom: "1px solid #2A3942",
                pb: 1,
              }}
            >
              <TextField
                value={about}
                onChange={(e) => setAbout(e.target.value.slice(0, 139))}
                variant="standard"
                fullWidth
                multiline
                InputProps={{
                  disableUnderline: true,
                  style: {
                    color: "#8696A0",
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    fontSize: 16,
                  },
                }}
                sx={{
                  "& .MuiInputBase-input::placeholder": { color: "#8696A0" },
                }}
              />
            </Box>
            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 0.5 }}>
              <Typography
                variant="caption"
                sx={{
                  color: "#8696A0",
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  fontSize: 12,
                }}
              >
                {about.length}/139
              </Typography>
            </Box>
          </Box>

          {/* Terms note */}
          <Typography
            variant="caption"
            sx={{
              color: "#8696A0",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              textAlign: "center",
              fontSize: 12,
              lineHeight: 1.6,
            }}
          >
            By tapping Next, you agree to the{" "}
            <Box
              component="span"
              sx={{ color: "#00A884", cursor: "pointer" }}
              onClick={() => navigate("HelpCenterScreen")}
            >
              Terms of Service
            </Box>
            {" and "}
            <Box
              component="span"
              sx={{ color: "#00A884", cursor: "pointer" }}
              onClick={() => navigate("PrivacySettingsScreen")}
            >
              Privacy Policy
            </Box>
          </Typography>

          {/* Next button */}
          <Button
            variant="contained"
            fullWidth
            onClick={handleSave}
            disabled={!name.trim()}
            sx={{
              bgcolor: "#00A884",
              color: "#111B21",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 700,
              fontSize: 16,
              py: 1.75,
              borderRadius: 3,
              textTransform: "none",
              minHeight: 52,
              "&:hover": { bgcolor: "#00C49A" },
              "&.Mui-disabled": { bgcolor: "#2A3942", color: "#8696A0" },
            }}
          >
            Next
          </Button>

          {/* Skip profile photo option */}
          <Button
            variant="text"
            onClick={handleSave}
            disabled={!name.trim()}
            sx={{
              color: "#8696A0",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              textTransform: "none",
              fontSize: 14,
              minHeight: 44,
              "&.Mui-disabled": { color: "#3A4A52" },
            }}
          >
            Skip for now
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default ProfileSetupScreen;