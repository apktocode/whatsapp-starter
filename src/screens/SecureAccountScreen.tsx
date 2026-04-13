import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import CloseIcon from "@mui/icons-material/Close";
import ShieldIcon from "@mui/icons-material/Shield";
import PhoneIcon from "@mui/icons-material/Phone";

const PHONE_NUMBER = "+1\u00A0650-555-0100";

const SecureAccountScreen = ({ navigate }: { navigate: (screen: string) => void }) => {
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
            Security
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, px: 3, py: 4, display: "flex", flexDirection: "column" }}>
        <Stack spacing={4} alignItems="center" sx={{ flex: 1 }}>
          {/* Shield illustration */}
          <Box
            sx={{
              width: 110,
              height: 110,
              borderRadius: "50%",
              bgcolor: "rgba(0,168,132,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mt: 2,
            }}
          >
            <ShieldIcon sx={{ fontSize: 60, color: "#00A884" }} />
          </Box>

          {/* Headline */}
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
              Secure your WhatsApp account
            </Typography>

            {/* Phone number display */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                bgcolor: "#1F2C34",
                borderRadius: 2,
                px: 2.5,
                py: 1.5,
                border: "1px solid #2A3942",
              }}
            >
              <PhoneIcon sx={{ fontSize: 18, color: "#8696A0" }} />
              <Typography
                sx={{
                  color: "#E9EDEF",
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  fontSize: 16,
                  fontWeight: 600,
                  letterSpacing: 0.5,
                }}
              >
                {PHONE_NUMBER}
              </Typography>
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                lineHeight: 1.7,
                fontSize: 14,
                px: 1,
              }}
            >
              Add a PIN to protect your{" "}
              <Box component="span" sx={{ color: "#E9EDEF", fontWeight: 600 }}>
                {PHONE_NUMBER}
              </Box>
              {" "}account. This PIN will be required when re-registering WhatsApp on a new device.{" "}
              <Box
                component="span"
                sx={{ color: "#00A884", cursor: "pointer", textDecoration: "underline" }}
                onClick={() => navigate("HelpCenterScreen")}
              >
                Learn more
              </Box>
            </Typography>
          </Stack>

          {/* Features list */}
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
                { icon: "🔒", title: "Extra protection", desc: "A PIN prevents others from registering your number" },
                { icon: "🔑", title: "You control access", desc: "Only you know your 6-digit PIN" },
                { icon: "📧", title: "Recovery email", desc: "Add an email to recover your account if you forget your PIN" },
              ].map((item, i) => (
                <Stack key={i} direction="row" spacing={2} alignItems="flex-start">
                  <Typography sx={{ fontSize: 20, mt: 0.25 }}>{item.icon}</Typography>
                  <Stack spacing={0.25}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#E9EDEF",
                        fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#8696A0",
                        fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                        fontSize: 12,
                        lineHeight: 1.5,
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </Stack>
                </Stack>
              ))}
            </Stack>
          </Box>

          <Box sx={{ flex: 1 }} />

          {/* Action button */}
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
                fontSize: 15,
                py: 1.75,
                borderRadius: 3,
                textTransform: "none",
                minHeight: 52,
                "&:hover": { bgcolor: "#00C49A" },
              }}
            >
              Enable two-step verification
            </Button>

            <Button
              variant="text"
              fullWidth
              onClick={() => navigate("HomeScreen")}
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                fontWeight: 500,
                fontSize: 14,
                py: 1.5,
                borderRadius: 3,
                textTransform: "none",
                minHeight: 48,
              }}
            >
              Maybe later
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default SecureAccountScreen;