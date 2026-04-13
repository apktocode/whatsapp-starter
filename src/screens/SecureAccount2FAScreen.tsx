import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import CloseIcon from "@mui/icons-material/Close";
import LockIcon from "@mui/icons-material/Lock";
import SecurityIcon from "@mui/icons-material/Security";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const SecureAccount2FAScreen = ({ navigate }: { navigate: (screen: string) => void }) => {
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
            Two-step verification
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, px: 3, py: 4, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Stack spacing={5} alignItems="center" sx={{ width: "100%", flex: 1 }}>
          {/* Shield with lock illustration */}
          <Box sx={{ position: "relative", mt: 2 }}>
            <Box
              sx={{
                width: 130,
                height: 130,
                borderRadius: "50%",
                bgcolor: "rgba(0,168,132,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SecurityIcon sx={{ fontSize: 72, color: "#00A884" }} />
            </Box>
            <Box
              sx={{
                position: "absolute",
                bottom: 8,
                right: 8,
                width: 36,
                height: 36,
                borderRadius: "50%",
                bgcolor: "#00A884",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LockIcon sx={{ fontSize: 20, color: "#111B21" }} />
            </Box>
          </Box>

          {/* Headline + description */}
          <Stack spacing={2} alignItems="center" sx={{ textAlign: "center" }}>
            <Typography
              variant="h5"
              sx={{
                color: "#E9EDEF",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                fontWeight: 700,
                lineHeight: 1.3,
              }}
            >
              Two-step verification
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                lineHeight: 1.7,
                fontSize: 14,
              }}
            >
              Add an extra layer of security by setting a 6-digit PIN. You will need this PIN when registering your phone number again.
            </Typography>
          </Stack>

          {/* Feature highlights */}
          <Stack spacing={2.5} sx={{ width: "100%", bgcolor: "#1F2C34", borderRadius: 3, p: 3, border: "1px solid #2A3942" }}>
            {[
              { icon: <CheckCircleIcon sx={{ color: "#00A884", fontSize: 22 }} />, text: "Prevent unauthorized registration of your number" },
              { icon: <CheckCircleIcon sx={{ color: "#00A884", fontSize: 22 }} />, text: "Required when setting up WhatsApp on a new device" },
              { icon: <CheckCircleIcon sx={{ color: "#00A884", fontSize: 22 }} />, text: "Optionally add a recovery email address" },
            ].map((item, i) => (
              <Stack key={i} direction="row" spacing={2} alignItems="center">
                {item.icon}
                <Typography
                  variant="body2"
                  sx={{
                    color: "#8696A0",
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    fontSize: 13,
                    lineHeight: 1.5,
                    flex: 1,
                  }}
                >
                  {item.text}
                </Typography>
              </Stack>
            ))}
          </Stack>

          {/* PIN preview */}
          <Box sx={{ width: "100%" }}>
            <Typography
              variant="caption"
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                textAlign: "center",
                display: "block",
                mb: 1.5,
                fontSize: 12,
              }}
            >
              You will create a 6-digit PIN
            </Typography>
            <Stack direction="row" spacing={1.5} justifyContent="center">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Box
                  key={i}
                  sx={{
                    width: 40,
                    height: 50,
                    borderRadius: 1.5,
                    bgcolor: "#1F2C34",
                    border: "1px solid #2A3942",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "center",
                    pb: 0.5,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "#2A3942",
                    }}
                  />
                </Box>
              ))}
            </Stack>
          </Box>

          <Box sx={{ flex: 1 }} />

          {/* Buttons */}
          <Stack spacing={2} sx={{ width: "100%" }}>
            <Button
              variant="contained"
              fullWidth
              onClick={() => navigate("TwoStepVerificationScreen")}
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
              Enable
            </Button>

            <Button
              variant="text"
              fullWidth
              onClick={() => navigate("HomeScreen")}
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                fontWeight: 500,
                fontSize: 15,
                py: 1.5,
                borderRadius: 3,
                textTransform: "none",
                minHeight: 48,
              }}
            >
              Not now
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default SecureAccount2FAScreen;