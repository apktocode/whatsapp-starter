import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import Paper from "@mui/material/Paper";
import { useTheme, alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import LockIcon from "@mui/icons-material/Lock";
import StorageIcon from "@mui/icons-material/Storage";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

interface Props {
  navigate: (screen: string) => void;
}

type RestoreStep =
  | "select-backup"
  | "restore-prompt"
  | "enter-password"
  | "enter-key"
  | "downloading"
  | "done";

const ENCRYPTION_KEY_GROUPS = [
  "A3F2", "9C1D", "E72B", "4F08",
  "31AA", "7C55", "B290", "0FE4",
  "D618", "5A3C", "8B77", "C249",
  "1E6F", "A04B", "FD93", "226E",
];

export default function RestoreBackupScreen({ navigate }: Props) {
  const theme = useTheme();
  const [step, setStep] = useState<RestoreStep>("select-backup");
  const [selectedBackup, setSelectedBackup] = useState<"drive" | "local">("drive");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [keyValues, setKeyValues] = useState<string[]>(Array(16).fill(""));
  const [progress, setProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showSkipDialog, setShowSkipDialog] = useState(false);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [progressInterval, setProgressInterval] = useState<number | null>(null);

  const handleBack = () => {
    if (step === "enter-password" || step === "enter-key") setStep("restore-prompt");
    else if (step === "restore-prompt") setStep("select-backup");
    else if (step === "select-backup") navigate("HomeScreen");
    else navigate("HomeScreen");
  };

  const startRestore = () => {
    setStep("downloading");
    setProgress(0);
    setIsDownloading(true);
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDownloading(false);
          setTimeout(() => setStep("done"), 800);
          return 100;
        }
        return prev + Math.random() * 8;
      });
    }, 400);
    setProgressInterval(interval);
  };

  const allKeysFilled = keyValues.every((v) => v.length === 4);

  const getRestoreStatusText = () => {
    if (progress < 80) return `Restoring your messages… ${Math.floor(progress)}%`;
    if (progress < 90) return `Almost done… ${Math.floor(progress)}%`;
    if (progress < 100) return `Finalizing… ${Math.floor(progress)}%`;
    return "Completing restore…";
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default" }}>
      {/* Toolbar */}
      {step !== "downloading" && (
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
          <Typography variant="h6" fontWeight={600} sx={{ ml: 1 }}>
            {step === "select-backup" ? "Select backup" : step === "restore-prompt" ? "Restore backup" : step === "enter-password" ? "Enter password" : step === "enter-key" ? "Enter encryption key" : "Restore backup"}
          </Typography>
        </Box>
      )}

      {/* SELECT BACKUP */}
      {step === "select-backup" && (
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
            We found multiple backups. Choose which one to restore.
          </Typography>

          {/* Drive option */}
          <Paper
            onClick={() => setSelectedBackup("drive")}
            elevation={0}
            sx={{
              p: 2,
              mb: 2,
              borderRadius: 2,
              border: `2px solid ${selectedBackup === "drive" ? theme.palette.primary.main : alpha(theme.palette.divider, 0.3)}`,
              cursor: "pointer",
              bgcolor: selectedBackup === "drive" ? alpha(theme.palette.primary.main, 0.06) : "background.paper",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {selectedBackup === "drive" ? (
                <RadioButtonCheckedIcon sx={{ color: "primary.main" }} />
              ) : (
                <RadioButtonUncheckedIcon sx={{ color: "text.secondary" }} />
              )}
              <CloudDownloadIcon sx={{ color: "primary.main" }} />
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" fontWeight={700}>
                  Google Drive
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  john.doe@gmail.com
                </Typography>
                <Box sx={{ display: "flex", gap: 1, mt: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">
                    Dec 12, 2024 · 1.24 GB
                  </Typography>
                  <LockIcon sx={{ fontSize: 12, color: "text.secondary", mt: 0.2 }} />
                </Box>
              </Box>
            </Box>
          </Paper>

          {/* Local option */}
          <Paper
            onClick={() => setSelectedBackup("local")}
            elevation={0}
            sx={{
              p: 2,
              mb: 3,
              borderRadius: 2,
              border: `2px solid ${selectedBackup === "local" ? theme.palette.primary.main : alpha(theme.palette.divider, 0.3)}`,
              cursor: "pointer",
              bgcolor: selectedBackup === "local" ? alpha(theme.palette.primary.main, 0.06) : "background.paper",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {selectedBackup === "local" ? (
                <RadioButtonCheckedIcon sx={{ color: "primary.main" }} />
              ) : (
                <RadioButtonUncheckedIcon sx={{ color: "text.secondary" }} />
              )}
              <StorageIcon sx={{ color: "text.secondary" }} />
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" fontWeight={700}>
                  This phone
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Dec 10, 2024 · 980 MB
                </Typography>
              </Box>
            </Box>
          </Paper>

          <Box sx={{ flex: 1 }} />

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ borderRadius: 3, textTransform: "none", fontWeight: 700, py: 1.5, mb: 1.5 }}
            onClick={() => setStep("restore-prompt")}
          >
            Continue
          </Button>
          <Button
            variant="text"
            fullWidth
            sx={{ textTransform: "none", color: "text.secondary" }}
            onClick={() => setShowSkipDialog(true)}
          >
            Skip
          </Button>
        </Box>
      )}

      {/* RESTORE PROMPT */}
      {step === "restore-prompt" && (
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: 2 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              py: 3,
              mb: 2,
            }}
          >
            <Box
              sx={{
                width: 80,
                height: 80,
                mb: 2,
                bgcolor: alpha(theme.palette.primary.main, 0.12),
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CloudDownloadIcon sx={{ fontSize: 40, color: "primary.main" }} />
            </Box>
          </Box>

          {/* Backup info card */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.background.paper, 0.7),
              border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
              mb: 3,
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Account
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                john.doe@gmail.com
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Date
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                December 12, 2024
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Size
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                1.24 GB
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="body2" color="text.secondary">
                Encryption
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <LockIcon sx={{ fontSize: 14, color: "success.main" }} />
                <Typography variant="body2" fontWeight={600} color="success.main">
                  Encrypted
                </Typography>
              </Box>
            </Box>
          </Box>

          <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block", lineHeight: 1.6 }}>
            Approx. 320 MB of media to download after setup.
          </Typography>

          <Typography variant="caption" color="text.secondary" sx={{ mb: 3, display: "block" }}>
            Restoring your chats will replace any existing messages.{" "}
            <Typography
              component="span"
              variant="caption"
              color="primary"
              sx={{ cursor: "pointer" }}
              onClick={() => {}}
            >
              Learn more
            </Typography>
          </Typography>

          <Box sx={{ flex: 1 }} />

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ borderRadius: 3, textTransform: "none", fontWeight: 700, py: 1.5, mb: 1.5 }}
            onClick={() => setStep("enter-password")}
          >
            Restore
          </Button>
          <Button
            variant="outlined"
            fullWidth
            size="large"
            sx={{ borderRadius: 3, textTransform: "none", fontWeight: 600, py: 1.5 }}
            onClick={() => setShowSkipDialog(true)}
          >
            Skip
          </Button>
        </Box>
      )}

      {/* ENTER PASSWORD */}
      {step === "enter-password" && (
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: 3 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 3,
            }}
          >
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
            Enter the password you used to encrypt your backup.
          </Typography>

          <TextField
            label="Backup password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError("");
            }}
            fullWidth
            autoFocus
            error={!!passwordError}
            helperText={passwordError}
            InputProps={{
              endAdornment: (
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              ),
            }}
            sx={{ mb: 2 }}
          />

          <Typography
            variant="body2"
            color="primary"
            sx={{ cursor: "pointer", textAlign: "center" }}
            onClick={() => setStep("enter-key")}
          >
            I forgot my password
          </Typography>

          <Box sx={{ flex: 1 }} />

          <Button
            variant="contained"
            fullWidth
            size="large"
            disabled={password.length < 1}
            sx={{ borderRadius: 3, textTransform: "none", fontWeight: 700, py: 1.5 }}
            onClick={() => {
              if (password.length < 6) {
                setPasswordError("Incorrect password. Please try again.");
              } else {
                startRestore();
              }
            }}
          >
            Continue
          </Button>
        </Box>
      )}

      {/* ENTER KEY */}
      {step === "enter-key" && (
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: 2 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                bgcolor: alpha(theme.palette.warning.main, 0.12),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LockIcon sx={{ fontSize: 32, color: "warning.main" }} />
            </Box>
          </Box>

          <Typography variant="subtitle1" fontWeight={700} textAlign="center" gutterBottom>
            Enter your 64-digit encryption key
          </Typography>

          <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3, lineHeight: 1.6 }}>
            Enter the 64-character key you saved when you set up encrypted backup.
          </Typography>

          {/* 16 key input boxes in 4 rows */}
          {[0, 1, 2, 3].map((row) => (
            <Box
              key={row}
              sx={{ display: "flex", gap: 0.75, mb: 0.75, justifyContent: "center" }}
            >
              {[0, 1, 2, 3].map((col) => {
                const idx = row * 4 + col;
                return (
                  <TextField
                    key={idx}
                    value={keyValues[idx]}
                    onChange={(e) => {
                      const val = e.target.value.toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 4);
                      const newKeys = [...keyValues];
                      newKeys[idx] = val;
                      setKeyValues(newKeys);
                    }}
                    inputProps={{
                      maxLength: 4,
                      style: {
                        fontFamily: "Roboto Mono, monospace",
                        fontSize: "0.8rem",
                        textAlign: "center",
                        letterSpacing: "0.15em",
                        padding: "8px 4px",
                      },
                    }}
                    sx={{
                      flex: 1,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 1,
                        bgcolor: keyValues[idx].length === 4
                          ? alpha(theme.palette.primary.main, 0.08)
                          : "background.paper",
                      },
                    }}
                  />
                );
              })}
            </Box>
          ))}

          <Typography variant="caption" color="text.secondary" textAlign="center" sx={{ mt: 1.5, display: "block" }}>
            Characters filled: {keyValues.join("").length} / 64
          </Typography>

          <Box sx={{ flex: 1 }} />

          <Button
            variant="contained"
            fullWidth
            size="large"
            disabled={!allKeysFilled}
            sx={{ borderRadius: 3, textTransform: "none", fontWeight: 700, py: 1.5, mt: 2 }}
            onClick={startRestore}
          >
            Continue
          </Button>
        </Box>
      )}

      {/* DOWNLOADING */}
      {step === "downloading" && (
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
          {isDownloading ? (
            <>
              <Box
                sx={{
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  bgcolor: alpha(theme.palette.primary.main, 0.12),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 4,
                  position: "relative",
                }}
              >
                <CircularProgress
                  size={100}
                  variant="determinate"
                  value={progress}
                  sx={{ position: "absolute" }}
                />
                <CloudDownloadIcon sx={{ fontSize: 40, color: "primary.main" }} />
              </Box>

              <Typography variant="h6" fontWeight={600} textAlign="center" gutterBottom>
                {getRestoreStatusText()}
              </Typography>

              <LinearProgress
                variant={progress >= 100 ? "indeterminate" : "determinate"}
                value={progress}
                sx={{
                  width: "100%",
                  height: 8,
                  borderRadius: 4,
                  mt: 2,
                  mb: 1,
                  bgcolor: alpha(theme.palette.primary.main, 0.15),
                  "& .MuiLinearProgress-bar": { borderRadius: 4 },
                }}
              />

              <Typography variant="caption" color="text.secondary" textAlign="center">
                Approx. 210 MB of media to download after setup
              </Typography>

              <Typography variant="caption" color="text.secondary" textAlign="center" sx={{ mt: 1 }}>
                Please keep the app open
              </Typography>
            </>
          ) : (
            <>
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
                Restore complete!
              </Typography>
              <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ lineHeight: 1.7 }}>
                Your messages have been restored successfully.
              </Typography>
            </>
          )}
        </Box>
      )}

      {/* DONE */}
      {step === "done" && (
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
            Restore complete!
          </Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ lineHeight: 1.7, mb: 4 }}>
            1,847 messages and 412 media files have been restored from your backup.
          </Typography>

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ borderRadius: 3, textTransform: "none", fontWeight: 700, py: 1.5 }}
            onClick={() => navigate("HomeScreen")}
          >
            Open WhatsApp
          </Button>
        </Box>
      )}

      {/* Skip dialog */}
      <Dialog
        open={showSkipDialog}
        onClose={() => setShowSkipDialog(false)}
        PaperProps={{ sx: { borderRadius: 3, mx: 2 } }}
      >
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <WarningAmberIcon sx={{ color: "warning.main" }} />
            <Typography variant="h6" fontWeight={700}>
              Skip restore?
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, mb: 3 }}>
            If you skip, your chat history will not be restored. You will start with a fresh account.
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5 }}>
            <Button
              fullWidth
              variant="outlined"
              sx={{ borderRadius: 2, textTransform: "none" }}
              onClick={() => setShowSkipDialog(false)}
            >
              Go back
            </Button>
            <Button
              fullWidth
              variant="contained"
              color="error"
              sx={{ borderRadius: 2, textTransform: "none" }}
              onClick={() => {
                setShowSkipDialog(false);
                navigate("HomeScreen");
              }}
            >
              Skip
            </Button>
          </Box>
        </Box>
      </Dialog>

      {/* Error dialog */}
      <Dialog
        open={showErrorDialog}
        onClose={() => setShowErrorDialog(false)}
        PaperProps={{ sx: { borderRadius: 3, mx: 2 } }}
      >
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={700} gutterBottom>
            Failed to restore
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, mb: 3 }}>
            We were unable to restore your backup. You can try again or continue without restoring.
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Button
              fullWidth
              variant="outlined"
              sx={{ borderRadius: 2, textTransform: "none" }}
              onClick={() => {
                setShowErrorDialog(false);
                setStep("restore-prompt");
              }}
            >
              Try again
            </Button>
            <Button
              fullWidth
              variant="text"
              sx={{ borderRadius: 2, textTransform: "none", color: "text.secondary" }}
              onClick={() => {
                setShowErrorDialog(false);
                navigate("HomeScreen");
              }}
            >
              Continue without restore
            </Button>
          </Box>
        </Box>
      </Dialog>
    </Box>
  );
}