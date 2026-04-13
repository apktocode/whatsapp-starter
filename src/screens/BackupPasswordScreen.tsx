import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Dialog from "@mui/material/Dialog";
import { useTheme, alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import LockIcon from "@mui/icons-material/Lock";
import VpnKeyIcon from "@mui/icons-material/VpnKey";

interface Props {
  navigate: (screen: string) => void;
}

type Step = "create" | "confirm" | "key-display" | "success";

const ENCRYPTION_KEY_GROUPS = [
  "A3F2", "9C1D", "E72B", "4F08",
  "31AA", "7C55", "B290", "0FE4",
  "D618", "5A3C", "8B77", "C249",
  "1E6F", "A04B", "FD93", "226E",
];

export default function BackupPasswordScreen({ navigate }: Props) {
  const theme = useTheme();
  const [step, setStep] = useState<Step>("create");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmError, setConfirmError] = useState(false);
  const [createError, setCreateError] = useState("");
  const [showKeyDialog, setShowKeyDialog] = useState(false);
  const [keyCopied, setKeyCopied] = useState(false);

  const handleBack = () => {
    if (step === "confirm") setStep("create");
    else if (step === "key-display") setStep("confirm");
    else if (step === "success") setStep("key-display");
    else navigate("EncryptedBackupSetupScreen");
  };

  const passwordStrength = () => {
    if (password.length === 0) return null;
    if (password.length < 6) return "weak";
    if (password.length < 10) return "fair";
    return "strong";
  };

  const strength = passwordStrength();

  const handleCreateNext = () => {
    if (password.length < 6) {
      setCreateError("Must be at least 6 characters");
      return;
    }
    if (password.length > 64) {
      setCreateError("Password is too long");
      return;
    }
    setCreateError("");
    setStep("confirm");
  };

  const handleConfirmNext = () => {
    if (confirmPassword !== password) {
      setConfirmError(true);
      return;
    }
    setConfirmError(false);
    setStep("key-display");
  };

  const handleKeyNext = () => {
    setStep("success");
  };

  const handleFinish = () => {
    navigate("BackupStorageScreen");
  };

  const stepTitle = () => {
    if (step === "create") return "Create a password";
    if (step === "confirm") return "Confirm password";
    if (step === "key-display") return "Your encryption key";
    return "Backup encrypted";
  };

  const stepNumber = step === "create" ? 1 : step === "confirm" ? 2 : step === "key-display" ? 3 : 4;
  const totalSteps = 4;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default" }}>
      {/* Toolbar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: "env(safe-area-inset-top, 0px)",
          minHeight: 56,
          bgcolor: "background.paper",
          borderBottom: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
        }}
      >
        <IconButton onClick={handleBack} sx={{ color: "text.primary" }}>
          <ArrowBackIcon />
        </IconButton>
        <Box sx={{ flex: 1, ml: 1 }}>
          <Typography variant="subtitle1" fontWeight={600}>
            {stepTitle()}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Step {stepNumber} of {totalSteps}
          </Typography>
        </Box>
      </Box>

      {/* Step progress dots */}
      <Box sx={{ display: "flex", gap: 1, px: 2, py: 1.5, bgcolor: "background.paper" }}>
        {Array.from({ length: totalSteps }).map((_, i) => (
          <Box
            key={i}
            sx={{
              height: 4,
              flex: 1,
              borderRadius: 2,
              bgcolor: i < stepNumber
                ? "primary.main"
                : alpha(theme.palette.primary.main, 0.2),
              transition: "all 0.3s",
            }}
          />
        ))}
      </Box>

      {/* CREATE PASSWORD STEP */}
      {step === "create" && (
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 3 }}>
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                bgcolor: alpha(theme.palette.primary.main, 0.12),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LockIcon sx={{ fontSize: 36, color: "primary.main" }} />
            </Box>
          </Box>

          <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3, lineHeight: 1.7 }}>
            Create a password to encrypt your backup. Make sure it is memorable — WhatsApp cannot reset it for you.
          </Typography>

          <TextField
            label="Backup password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setCreateError("");
            }}
            fullWidth
            autoFocus
            error={!!createError}
            helperText={createError || (strength === null ? "Must be at least 6 characters" : "")}
            InputProps={{
              endAdornment: (
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              ),
            }}
            sx={{ mb: 1.5 }}
          />

          {/* Password strength indicator */}
          {strength && !createError && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              {strength === "strong" ? (
                <CheckCircleIcon sx={{ fontSize: 16, color: "success.main" }} />
              ) : (
                <ErrorIcon sx={{ fontSize: 16, color: strength === "weak" ? "error.main" : "warning.main" }} />
              )}
              <Typography
                variant="caption"
                sx={{
                  color:
                    strength === "strong"
                      ? "success.main"
                      : strength === "fair"
                      ? "warning.main"
                      : "error.main",
                  fontWeight: 600,
                }}
              >
                {strength === "strong" ? "Strong password" : strength === "fair" ? "Fair password" : "Weak password"}
              </Typography>
              <Box sx={{ flex: 1, display: "flex", gap: 0.5 }}>
                {[1, 2, 3].map((bar) => (
                  <Box
                    key={bar}
                    sx={{
                      height: 3,
                      flex: 1,
                      borderRadius: 1,
                      bgcolor:
                        bar <= (strength === "strong" ? 3 : strength === "fair" ? 2 : 1)
                          ? strength === "strong"
                            ? "success.main"
                            : strength === "fair"
                            ? "warning.main"
                            : "error.main"
                          : alpha(theme.palette.divider, 0.3),
                    }}
                  />
                ))}
              </Box>
            </Box>
          )}

          <Typography
            variant="caption"
            color="primary"
            sx={{ textDecoration: "underline", cursor: "pointer", mb: 2 }}
            onClick={() => {}}
          >
            Learn about end-to-end encrypted backups
          </Typography>

          <Box sx={{ flex: 1 }} />

          <Button
            variant="contained"
            fullWidth
            size="large"
            disabled={password.length < 6}
            sx={{ borderRadius: 3, textTransform: "none", fontWeight: 700, py: 1.5 }}
            onClick={handleCreateNext}
          >
            Next
          </Button>
        </Box>
      )}

      {/* CONFIRM PASSWORD STEP */}
      {step === "confirm" && (
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 3 }}>
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                bgcolor: alpha(theme.palette.primary.main, 0.12),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LockIcon sx={{ fontSize: 36, color: "primary.main" }} />
            </Box>
          </Box>

          <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3, lineHeight: 1.7 }}>
            Re-enter your password to make sure you typed it correctly.
          </Typography>

          <TextField
            label="Confirm password"
            type={showConfirm ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setConfirmError(false);
            }}
            fullWidth
            autoFocus
            error={confirmError}
            helperText={confirmError ? "Passwords don't match" : ""}
            InputProps={{
              endAdornment: (
                <IconButton onClick={() => setShowConfirm(!showConfirm)} edge="end">
                  {showConfirm ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              ),
            }}
            sx={{ mb: 2 }}
          />

          <Box sx={{ flex: 1 }} />

          <Button
            variant="contained"
            fullWidth
            size="large"
            disabled={confirmPassword.length < 1}
            sx={{ borderRadius: 3, textTransform: "none", fontWeight: 700, py: 1.5 }}
            onClick={handleConfirmNext}
          >
            Next
          </Button>
        </Box>
      )}

      {/* KEY DISPLAY STEP */}
      {step === "key-display" && (
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                bgcolor: alpha(theme.palette.warning.main, 0.12),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <VpnKeyIcon sx={{ fontSize: 36, color: "warning.main" }} />
            </Box>
          </Box>

          <Typography variant="h6" fontWeight={700} textAlign="center" gutterBottom>
            Save your encryption key
          </Typography>

          <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3, lineHeight: 1.7 }}>
            This 64-character key is a backup to access your chats if you forget your password. Store it somewhere safe.
          </Typography>

          {/* Key display grid */}
          <Box
            sx={{
              bgcolor: alpha(theme.palette.background.paper, 0.8),
              borderRadius: 2,
              p: 2,
              border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
              mb: 2,
            }}
          >
            {[0, 1, 2, 3].map((row) => (
              <Box
                key={row}
                sx={{
                  display: "flex",
                  gap: 1,
                  mb: row < 3 ? 1 : 0,
                  justifyContent: "center",
                }}
              >
                {[0, 1, 2, 3].map((col) => {
                  const idx = row * 4 + col;
                  return (
                    <Box
                      key={col}
                      sx={{
                        flex: 1,
                        py: 1,
                        px: 0.5,
                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                        borderRadius: 1,
                        textAlign: "center",
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.15)}`,
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "Roboto Mono, monospace",
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          letterSpacing: 1,
                          color: "primary.main",
                        }}
                      >
                        {ENCRYPTION_KEY_GROUPS[idx]}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            ))}
          </Box>

          <Button
            variant="outlined"
            fullWidth
            sx={{ mb: 2, borderRadius: 2, textTransform: "none" }}
            onClick={() => {
              setKeyCopied(true);
              setTimeout(() => setKeyCopied(false), 2000);
            }}
          >
            {keyCopied ? "Copied!" : "Copy key to clipboard"}
          </Button>

          <Typography variant="caption" color="error" textAlign="center" sx={{ mb: 2, display: "block" }}>
            ⚠️ WhatsApp cannot restore your backup if you lose this key
          </Typography>

          <Box sx={{ flex: 1 }} />

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ borderRadius: 3, textTransform: "none", fontWeight: 700, py: 1.5 }}
            onClick={handleKeyNext}
          >
            I have saved my key
          </Button>
        </Box>
      )}

      {/* SUCCESS STEP */}
      {step === "success" && (
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            p: 3,
          }}
        >
          <Box
            sx={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              bgcolor: alpha(theme.palette.success.main, 0.15),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 3,
            }}
          >
            <CheckCircleIcon sx={{ fontSize: 52, color: "success.main" }} />
          </Box>
          <Typography variant="h5" fontWeight={700} textAlign="center" gutterBottom>
            Backup encrypted!
          </Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ lineHeight: 1.7, mb: 4 }}>
            Your WhatsApp backup is now end-to-end encrypted and protected with your password. Only you can restore it.
          </Typography>

          <Box
            sx={{
              width: "100%",
              p: 2,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.success.main, 0.08),
              border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
              mb: 4,
            }}
          >
            <Typography variant="body2" textAlign="center" color="text.secondary">
              Next backup will be encrypted and uploaded to{" "}
              <Typography component="span" variant="body2" color="text.primary" fontWeight={600}>
                john.doe@gmail.com
              </Typography>
            </Typography>
          </Box>

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ borderRadius: 3, textTransform: "none", fontWeight: 700, py: 1.5 }}
            onClick={handleFinish}
          >
            Done
          </Button>
        </Box>
      )}

      {/* Info Dialog */}
      <Dialog
        open={showKeyDialog}
        onClose={() => setShowKeyDialog(false)}
        PaperProps={{ sx: { borderRadius: 3, mx: 2 } }}
      >
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={700} gutterBottom>
            About encryption keys
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
            Your encryption key is a 64-character hexadecimal string that encrypts your backup. Store it somewhere safe like a password manager or printed document.
          </Typography>
          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2, borderRadius: 2, textTransform: "none" }}
            onClick={() => setShowKeyDialog(false)}
          >
            Got it
          </Button>
        </Box>
      </Dialog>
    </Box>
  );
}