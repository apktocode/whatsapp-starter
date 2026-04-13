import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import { useState } from "react";
import { AppToolbar } from "../components/AppToolbar";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import { alpha } from "@mui/material/styles";

export default function CreateSecretCodeScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [code, setCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [touched, setTouched] = useState(false);

  const isValid = code.length >= 4;
  const showError = touched && !isValid && code.length > 0;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default" }}>
      <AppToolbar title="Create secret code" onBack={() => navigate("ChatLockSettingsScreen")} />

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", px: 3, pt: 4 }}>
        {/* Illustration */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Box
            sx={{
              width: 88,
              height: 88,
              borderRadius: "50%",
              bgcolor: alpha("#FF9800", 0.15),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <VpnKeyIcon sx={{ fontSize: 44, color: "#FF9800" }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, textAlign: "center", color: "text.primary" }}>
            Create a secret code
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", textAlign: "center", mt: 1, lineHeight: 1.6 }}>
            Your secret code lets you quickly open your locked chats without biometrics.
          </Typography>
        </Box>

        {/* Input */}
        <TextField
          fullWidth
          autoFocus
          label="Secret code"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setTouched(true);
          }}
          type={showCode ? "text" : "password"}
          error={showError}
          helperText={
            showError
              ? "Secret code must be at least 4 characters"
              : "Use letters, numbers, emoji, or a combination. Minimum 4 characters."
          }
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowCode((v) => !v)} edge="end" sx={{ color: "text.secondary" }}>
                  {showCode ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            mb: 2,
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#25D366",
              },
            },
            "& .MuiInputLabel-root.Mui-focused": { color: "#25D366" },
          }}
        />

        {/* Example hint */}
        <Box
          sx={{
            p: 1.5,
            borderRadius: 2,
            bgcolor: alpha("#25D366", 0.08),
            border: "1px solid",
            borderColor: alpha("#25D366", 0.2),
            mb: 3,
          }}
        >
          <Typography variant="caption" sx={{ color: "text.secondary", display: "block", lineHeight: 1.5 }}>
            💡 <strong>Tips:</strong> You can use words like "sunshine7", a combination of emoji and letters, or any phrase that is easy for you to remember but hard for others to guess.
          </Typography>
        </Box>

        <Box sx={{ flex: 1 }} />

        {/* Next button */}
        <Button
          fullWidth
          variant="contained"
          disabled={!isValid}
          onClick={() => navigate("ConfirmSecretCodeScreen")}
          sx={{
            bgcolor: "#25D366",
            "&:hover": { bgcolor: "#1da851" },
            "&.Mui-disabled": { bgcolor: alpha("#25D366", 0.3), color: "rgba(255,255,255,0.5)" },
            borderRadius: 3,
            py: 1.75,
            fontWeight: 700,
            fontSize: "1rem",
            mb: 3,
            color: "#fff",
          }}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
}