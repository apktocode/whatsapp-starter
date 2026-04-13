import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Dialog from "@mui/material/Dialog";
import CloseIcon from "@mui/icons-material/Close";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import { useState } from "react";

const MoveAccountScreen = ({ navigate }: { navigate: (screen: string) => void }) => {
  const [loginFailedDialog, setLoginFailedDialog] = useState(false);

  return (
    <Box sx={{ minHeight: "100dvh", bgcolor: "#111B21", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#1F2C34" }}>
        <Toolbar>
          <IconButton edge="start" onClick={() => navigate("HomeScreen")} sx={{ color: "#E9EDEF", mr: 1 }}>
            <CloseIcon />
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
            Move to new device
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, px: 3, py: 4, display: "flex", flexDirection: "column" }}>
        <Stack spacing={4} alignItems="center" sx={{ flex: 1 }}>
          {/* Illustration */}
          <Box
            sx={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              bgcolor: "rgba(0,168,132,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mt: 2,
            }}
          >
            <PhoneAndroidIcon sx={{ fontSize: 64, color: "#00A884" }} />
          </Box>

          {/* Headline */}
          <Stack spacing={1.5} alignItems="center">
            <Typography
              variant="h5"
              sx={{
                color: "#E9EDEF",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                fontWeight: 700,
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              Your account is being set up on a new phone
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                textAlign: "center",
                lineHeight: 1.7,
                fontSize: 14,
              }}
            >
              Your chats will be moved to your new device.{" "}
              <Box
                component="span"
                sx={{ color: "#00A884", cursor: "pointer", textDecoration: "underline" }}
                onClick={() => navigate("BackupStorageScreen")}
              >
                Create a backup
              </Box>
              {" "}before continuing to save your chat history.
            </Typography>
          </Stack>

          {/* Info card */}
          <Box
            sx={{
              width: "100%",
              bgcolor: "#1F2C34",
              borderRadius: 2,
              p: 2.5,
              border: "1px solid #2A3942",
            }}
          >
            <Stack spacing={2}>
              {[
                { icon: "💬", label: "Messages & calls will move to new phone" },
                { icon: "📸", label: "Photos & videos will be accessible from new device" },
                { icon: "⚙️", label: "Your settings and preferences will transfer" },
              ].map((item, i) => (
                <Stack key={i} direction="row" spacing={2} alignItems="center">
                  <Typography sx={{ fontSize: 20 }}>{item.icon}</Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#8696A0",
                      fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                      fontSize: 13,
                      lineHeight: 1.5,
                    }}
                  >
                    {item.label}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>

          <Box sx={{ flex: 1 }} />

          {/* Action buttons */}
          <Stack spacing={2} sx={{ width: "100%" }}>
            <Button
              variant="contained"
              fullWidth
              onClick={() => navigate("DataMigrationScreen")}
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
              }}
            >
              Continue
            </Button>

            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate("HomeScreen")}
              sx={{
                color: "#E9EDEF",
                borderColor: "#2A3942",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                fontWeight: 600,
                fontSize: 15,
                py: 1.75,
                borderRadius: 3,
                textTransform: "none",
                minHeight: 52,
                "&:hover": { bgcolor: "rgba(42,57,66,0.4)", borderColor: "#3A4A52" },
              }}
            >
              Cancel
            </Button>
          </Stack>
        </Stack>
      </Box>

      {/* Login failed dialog */}
      <Dialog
        open={loginFailedDialog}
        onClose={() => setLoginFailedDialog(false)}
        PaperProps={{ sx: { bgcolor: "#1F2C34", borderRadius: 3, mx: 3 } }}
      >
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 600, mb: 1 }}>
            Login failed
          </Typography>
          <Typography variant="body2" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", mb: 3 }}>
            Your session has expired. Please log in again to continue.
          </Typography>
          <Stack direction="row" justifyContent="flex-end">
            <Button
              onClick={() => navigate("WelcomeScreen")}
              sx={{ color: "#00A884", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", textTransform: "none", minHeight: 44, fontWeight: 700 }}
            >
              OK
            </Button>
          </Stack>
        </Box>
      </Dialog>
    </Box>
  );
};

export default MoveAccountScreen;