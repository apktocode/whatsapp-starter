import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { useTheme, alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LockIcon from "@mui/icons-material/Lock";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import SecurityIcon from "@mui/icons-material/Security";
import CloudDoneIcon from "@mui/icons-material/CloudDone";

interface Props {
  navigate: (screen: string) => void;
}

type Step = "intro" | "choose-method";

export default function EncryptedBackupSetupScreen({ navigate }: Props) {
  const theme = useTheme();
  const [step, setStep] = useState<Step>("intro");

  const handleBack = () => {
    if (step === "choose-method") {
      setStep("intro");
    } else {
      navigate("BackupStorageScreen");
    }
  };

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
        <Typography variant="h6" fontWeight={600} sx={{ ml: 1 }}>
          Encrypted Backup
        </Typography>
      </Box>

      {step === "intro" && (
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: 3 }}>
          {/* Hero */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              py: 4,
              mb: 2,
            }}
          >
            <Box
              sx={{
                width: 88,
                height: 88,
                borderRadius: "50%",
                bgcolor: alpha(theme.palette.primary.main, 0.15),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 3,
              }}
            >
              <LockIcon sx={{ fontSize: 44, color: "primary.main" }} />
            </Box>
            <Typography variant="h5" fontWeight={700} textAlign="center" gutterBottom>
              End-to-end Encrypted Backup
            </Typography>
            <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ lineHeight: 1.7 }}>
              When you turn on end-to-end encrypted backup, only you can read your chats — not WhatsApp, Google, or anyone else.
            </Typography>
          </Box>

          {/* Feature list */}
          {[
            {
              icon: <SecurityIcon sx={{ color: "primary.main" }} />,
              title: "Your backup is private",
              desc: "Protected with a password or 64-digit encryption key that only you know.",
            },
            {
              icon: <CloudDoneIcon sx={{ color: "primary.main" }} />,
              title: "Backed up securely",
              desc: "Your encrypted backup is stored safely on Google Drive.",
            },
            {
              icon: <VpnKeyIcon sx={{ color: "primary.main" }} />,
              title: "Only you can restore",
              desc: "WhatsApp cannot reset your password or restore your backup without your key.",
            },
          ].map((item, i) => (
            <Box
              key={i}
              sx={{
                display: "flex",
                gap: 2,
                mb: 2.5,
                p: 2,
                borderRadius: 2,
                bgcolor: alpha(theme.palette.primary.main, 0.06),
              }}
            >
              <Box sx={{ mt: 0.25 }}>{item.icon}</Box>
              <Box>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {item.desc}
                </Typography>
              </Box>
            </Box>
          ))}

          <Box sx={{ flex: 1 }} />

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ borderRadius: 3, textTransform: "none", fontWeight: 700, py: 1.5, mb: 2 }}
            onClick={() => setStep("choose-method")}
          >
            Continue
          </Button>
          <Button
            variant="text"
            fullWidth
            sx={{ textTransform: "none", color: "text.secondary" }}
            onClick={() => navigate("BackupStorageScreen")}
          >
            Not now
          </Button>
        </Box>
      )}

      {step === "choose-method" && (
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: 3 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Secure your backup
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4, lineHeight: 1.7 }}>
            Choose how you want to secure your end-to-end encrypted backup. You will need this to restore your backup.
          </Typography>

          {/* Password option */}
          <Box
            onClick={() => navigate("BackupPasswordScreen")}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: `2px solid ${theme.palette.primary.main}`,
              bgcolor: alpha(theme.palette.primary.main, 0.06),
              cursor: "pointer",
              mb: 2,
              "&:active": { opacity: 0.8 },
            }}
          >
            <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  bgcolor: alpha(theme.palette.primary.main, 0.15),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <LockIcon sx={{ color: "primary.main" }} />
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                  Use a password
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  Create a password to encrypt your backup. You will need to remember this password to restore your backup.
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Key option */}
          <Box
            onClick={() => navigate("BackupPasswordScreen")}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
              bgcolor: alpha(theme.palette.background.paper, 0.6),
              cursor: "pointer",
              mb: 2,
              "&:active": { opacity: 0.8 },
            }}
          >
            <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  bgcolor: alpha(theme.palette.text.secondary, 0.1),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <VpnKeyIcon sx={{ color: "text.secondary" }} />
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                  Use a 64-digit encryption key
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  Generate a unique key to encrypt your backup. You will need to save this key to restore your backup.
                </Typography>
              </Box>
            </Box>
          </Box>

          <Typography variant="caption" color="text.secondary" sx={{ textAlign: "center", mt: 1, lineHeight: 1.6 }}>
            If you forget your password or lose your encryption key, WhatsApp cannot restore your backup.
          </Typography>
        </Box>
      )}
    </Box>
  );
}