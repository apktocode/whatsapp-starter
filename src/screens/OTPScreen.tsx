import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Dialog from "@mui/material/Dialog";
import CircularProgress from "@mui/material/CircularProgress";
import { useState, useRef, useEffect } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

const PHONE = "+1\u00A0650-555-0100";
const CODE_LENGTH = 6;

const OTPScreen = ({ navigate }: { navigate: (screen: string) => void }) => {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [errorDialog, setErrorDialog] = useState<string | null>(null);
  const [cancelDialog, setCancelDialog] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer((t) => t - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleDigitInput = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const newCode = [...code];
    newCode[index] = digit;
    setCode(newCode);
    if (digit && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
    if (newCode.every((d) => d !== "")) {
      // Auto-submit
      handleVerify(newCode.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (enteredCode?: string) => {
    const finalCode = enteredCode || code.join("");
    if (finalCode.length < 6) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (finalCode === "123456") {
        setErrorDialog("wrong");
      } else {
        navigate("ProfileSetupScreen");
      }
    }, 1500);
  };

  const handleResend = () => {
    if (resendTimer > 0) return;
    setResendTimer(60);
    setCode(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
  };

  return (
    <Box sx={{ minHeight: "100dvh", bgcolor: "#111B21", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#1F2C34" }}>
        <Toolbar>
          <IconButton edge="start" onClick={() => setCancelDialog(true)} sx={{ color: "#E9EDEF", mr: 1 }}>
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
            Verify your number
          </Typography>
          <IconButton onClick={() => navigate("HelpCenterScreen")} sx={{ color: "#E9EDEF" }}>
            <HelpOutlineIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, px: 3, py: 4, display: "flex", flexDirection: "column" }}>
        <Stack spacing={4} alignItems="center">
          {/* Headline */}
          <Stack spacing={1.5} alignItems="center">
            <Typography
              variant="body1"
              sx={{
                color: "#E9EDEF",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                textAlign: "center",
                lineHeight: 1.6,
                fontSize: 15,
              }}
            >
              We sent a 6-digit code to{" "}
              <Box component="span" sx={{ color: "#00A884", fontWeight: 600 }}>
                {PHONE}
              </Box>
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                textAlign: "center",
                fontSize: 13,
              }}
            >
              This helps confirm it is really you setting up WhatsApp on this new device.{" "}
              <Box
                component="span"
                sx={{ color: "#00A884", cursor: "pointer", textDecoration: "underline" }}
                onClick={() => navigate("HelpCenterScreen")}
              >
                Learn more
              </Box>
            </Typography>
          </Stack>

          {/* OTP Input Boxes */}
          <Stack direction="row" spacing={1.5} justifyContent="center">
            {code.map((digit, i) => (
              <Box
                key={i}
                sx={{
                  width: 44,
                  height: 54,
                  borderBottom: "2px solid",
                  borderColor: digit ? "#00A884" : "#2A3942",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "border-color 0.2s",
                }}
              >
                <Box
                  component="input"
                  ref={(el) => { inputRefs.current[i] = el as HTMLInputElement; }}
                  value={digit}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleDigitInput(i, e.target.value)}
                  onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => handleKeyDown(i, e)}
                  inputMode="numeric"
                  maxLength={1}
                  sx={{
                    width: "100%",
                    height: "100%",
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    textAlign: "center",
                    fontSize: 28,
                    fontWeight: 700,
                    color: "#E9EDEF",
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    cursor: "text",
                  }}
                />
              </Box>
            ))}
          </Stack>

          {/* Resend options */}
          <Stack spacing={1} alignItems="center">
            <Typography
              variant="body2"
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                textAlign: "center",
                fontSize: 13,
              }}
            >
              {"Didn't receive the code? "}
              {resendTimer > 0 ? (
                <Box component="span" sx={{ color: "#8696A0" }}>
                  Resend in {resendTimer}s
                </Box>
              ) : (
                <Box
                  component="span"
                  sx={{ color: "#00A884", cursor: "pointer", textDecoration: "underline" }}
                  onClick={handleResend}
                >
                  Resend it
                </Box>
              )}
              {" or "}
              <Box
                component="span"
                sx={{ color: "#00A884", cursor: "pointer", textDecoration: "underline" }}
                onClick={() => navigate("PhoneVerificationScreen")}
              >
                try a voice call
              </Box>
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                textAlign: "center",
                fontSize: 13,
              }}
            >
              Already have a code from your old device?{" "}
              <Box
                component="span"
                sx={{ color: "#00A884", cursor: "pointer", textDecoration: "underline" }}
                onClick={() => navigate("ProfileSetupScreen")}
              >
                Confirm with second code
              </Box>
            </Typography>
          </Stack>

          {/* Verify Button */}
          <Button
            variant="contained"
            fullWidth
            onClick={() => handleVerify()}
            disabled={code.some((d) => d === "") || loading}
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
            {loading ? <CircularProgress size={22} sx={{ color: "#111B21" }} /> : "Verify"}
          </Button>

          {/* Wrong number */}
          <Button
            variant="text"
            onClick={() => navigate("PhoneVerificationScreen")}
            sx={{
              color: "#8696A0",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              textTransform: "none",
              fontSize: 14,
              minHeight: 44,
            }}
          >
            Wrong number? Change it
          </Button>
        </Stack>
      </Box>

      {/* Loading overlay */}
      {loading && (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            bgcolor: "rgba(17,27,33,0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <Box
            sx={{
              bgcolor: "#1F2C34",
              borderRadius: 3,
              p: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            <CircularProgress sx={{ color: "#00A884" }} />
            <Typography sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: 14 }}>
              Verifying...
            </Typography>
          </Box>
        </Box>
      )}

      {/* Cancel dialog */}
      <Dialog
        open={cancelDialog}
        onClose={() => setCancelDialog(false)}
        PaperProps={{ sx: { bgcolor: "#1F2C34", borderRadius: 3, mx: 3 } }}
      >
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 600, mb: 1 }}>
            Cancel verification?
          </Typography>
          <Typography variant="body2" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", mb: 3 }}>
            You will need to enter your phone number again.
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button onClick={() => setCancelDialog(false)} sx={{ color: "#00A884", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", textTransform: "none", minHeight: 44 }}>
              Cancel
            </Button>
            <Button onClick={() => navigate("PhoneVerificationScreen")} sx={{ color: "#00A884", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", textTransform: "none", minHeight: 44, fontWeight: 700 }}>
              OK
            </Button>
          </Stack>
        </Box>
      </Dialog>

      {/* Wrong code dialog */}
      <Dialog
        open={errorDialog === "wrong"}
        onClose={() => setErrorDialog(null)}
        PaperProps={{ sx: { bgcolor: "#1F2C34", borderRadius: 3, mx: 3 } }}
      >
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 600, mb: 1 }}>
            Incorrect code
          </Typography>
          <Typography variant="body2" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", mb: 3 }}>
            The code you entered for{" "}
            <Box component="span" sx={{ color: "#E9EDEF", fontWeight: 600 }}>
              {PHONE}
            </Box>{" "}
            is incorrect. Please check the code and try again.
          </Typography>
          <Stack direction="row" justifyContent="flex-end">
            <Button
              onClick={() => { setErrorDialog(null); setCode(["", "", "", "", "", ""]); }}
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

export default OTPScreen;