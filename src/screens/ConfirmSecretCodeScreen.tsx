import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useState } from "react";
import { AppToolbar } from "../components/AppToolbar";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import LockIcon from "@mui/icons-material/Lock";
import { alpha } from "@mui/material/styles";

const CREATED_CODE = "sunshine7";

export default function ConfirmSecretCodeScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [confirmation, setConfirmation] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [snackbar, setSnackbar] = useState(false);

  const isMatch = confirmation === CREATED_CODE;
  const isMismatch = submitted && !isMatch && confirmation.length > 0;

  const getHelperText = () => {
    if (isMismatch) return "Secret codes don't match";
    if (isMatch && confirmation.length > 0) return "Secret code confirmed";
    return "Enter your secret code again";
  };

  const getHelperColor = () => {
    if (isMismatch) return "error";
    if (isMatch && confirmation.length > 0) return "#25D366";
    return "text.secondary";
  };

  const getEndAdornment = () => {
    if (isMatch && confirmation.length > 0) {
      return (
        <InputAdornment position="end">
          <CheckCircleIcon sx={{ color: "#25D366" }} />
        </InputAdornment>
      );
    }
    if (isMismatch) {
      return (
        <InputAdornment position="end">
          <ErrorIcon sx={{ color: "error.main" }} />
        </InputAdornment>
      );
    }
    return (
      <InputAdornment position="end">
        <IconButton onClick={() => setShowCode((v) => !v)} edge="end" sx={{ color: "text.secondary" }}>
          {showCode ? <VisibilityOffIcon /> : <VisibilityIcon />}
        </IconButton>
      </InputAdornment>
    );
  };

  const handleConfirm = () => {
    setSubmitted(true);
    if (isMatch) {
      setSnackbar(true);
      setTimeout(() => navigate("ChatLockSettingsScreen"), 1500);
    } else {
      setConfirmation("");
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default" }}>
      <AppToolbar title="Confirm secret code" onBack={() => navigate("CreateSecretCodeScreen")} />

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", px: 3, pt: 4 }}>
        {/* Illustration */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 4 }}>
          <Box
            sx={{
              width: 88,
              height: 88,
              borderRadius: "50%",
              bgcolor: alpha("#25D366", 0.15),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <LockIcon sx={{ fontSize: 44, color: "#25D366" }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, textAlign: "center", color: "text.primary" }}>
            Confirm your code
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", textAlign: "center", mt: 1, lineHeight: 1.6 }}>
            Enter your secret code again to confirm it.
          </Typography>
        </Box>

        {/* Input */}
        <TextField
          fullWidth
          autoFocus
          label="Confirm secret code"
          value={confirmation}
          onChange={(e) => {
            setConfirmation(e.target.value);
            setSubmitted(false);
          }}
          type={showCode && !(isMatch && confirmation.length > 0) && !isMismatch ? "text" : "password"}
          error={isMismatch}
          helperText={
            <Box component="span" sx={{ color: getHelperColor() }}>
              {getHelperText()}
            </Box>
          }
          InputProps={{
            endAdornment: getEndAdornment(),
          }}
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: isMatch && confirmation.length > 0 ? "#25D366" : isMismatch ? "error.main" : "#25D366",
              },
            },
            "& .MuiInputLabel-root.Mui-focused": { color: "#25D366" },
          }}
        />

        <Box sx={{ flex: 1 }} />

        {/* Confirm Button */}
        <Button
          fullWidth
          variant="contained"
          disabled={confirmation.length === 0}
          onClick={handleConfirm}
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
          Confirm
        </Button>
      </Box>

      <Snackbar
        open={snackbar}
        autoHideDuration={2000}
        onClose={() => setSnackbar(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" sx={{ bgcolor: "#25D366" }}>
          Secret code added
        </Alert>
      </Snackbar>
    </Box>
  );
}