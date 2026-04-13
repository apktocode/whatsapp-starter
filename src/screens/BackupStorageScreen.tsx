import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import LinearProgress from "@mui/material/LinearProgress";
import Divider from "@mui/material/Divider";
import Switch from "@mui/material/Switch";
import { AppToolbar } from "../components/AppToolbar";
import { SettingsRow } from "../components/SettingsRow";
import BackupIcon from "@mui/icons-material/Backup";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import LockIcon from "@mui/icons-material/Lock";
import StorageIcon from "@mui/icons-material/Storage";
import WifiIcon from "@mui/icons-material/Wifi";
import { useTheme, alpha } from "@mui/material/styles";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";

interface Props {
  navigate: (screen: string) => void;
}

export default function BackupStorageScreen({ navigate }: Props) {
  const theme = useTheme();
  const [autoBackup, setAutoBackup] = useState(true);
  const [backupOverCellular, setBackupOverCellular] = useState(false);
  const [includeVideos, setIncludeVideos] = useState(false);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default" }}>
      <AppToolbar title="Chats" onBack={() => navigate("SettingsScreen")} />

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Backup Status Card */}
        <Box
          sx={{
            m: 2,
            p: 2,
            borderRadius: 3,
            bgcolor: alpha(theme.palette.primary.main, 0.12),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
            <CloudDoneIcon sx={{ color: "primary.main", fontSize: 28 }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle1" fontWeight={600}>
                Last backup
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Today at 2:34 AM
              </Typography>
            </Box>
            <Chip
              label="Up to date"
              size="small"
              sx={{
                bgcolor: alpha(theme.palette.success.main, 0.15),
                color: "success.main",
                fontWeight: 600,
                fontSize: "0.7rem",
              }}
            />
          </Box>

          <Box sx={{ mb: 1 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">
                Google Drive usage
              </Typography>
              <Typography variant="caption" color="text.secondary">
                1.24 GB / 15 GB
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={8.3}
              sx={{
                height: 6,
                borderRadius: 3,
                bgcolor: alpha(theme.palette.primary.main, 0.15),
                "& .MuiLinearProgress-bar": { borderRadius: 3 },
              }}
            />
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1.5 }}>
            <Typography variant="caption" color="text.secondary">
              Messages: 842 MB
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Media: 420 MB
            </Typography>
          </Box>

          <Button
            variant="contained"
            fullWidth
            startIcon={<BackupIcon />}
            sx={{ mt: 2, borderRadius: 2, textTransform: "none", fontWeight: 600 }}
            onClick={() => {}}
          >
            Back Up Now
          </Button>
        </Box>

        {/* Google Drive Section */}
        <Typography
          variant="caption"
          color="primary"
          sx={{ px: 2, pt: 1, pb: 0.5, display: "block", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}
        >
          Google Drive
        </Typography>

        <Box sx={{ bgcolor: "surface.main", mx: 0 }}>
          <SettingsRow
            icon={<CloudDoneIcon />}
            title="Back up to Google Drive"
            subtitle="john.doe@gmail.com"
            trailing={
              <Switch
                checked={autoBackup}
                onChange={(e) => setAutoBackup(e.target.checked)}
                size="small"
              />
            }
          />
          <Divider sx={{ ml: 7 }} />
          <SettingsRow
            icon={<Box sx={{ width: 24 }} />}
            title="Backup frequency"
            subtitle="Daily"
            onClick={() => {}}
          />
          <Divider sx={{ ml: 7 }} />
          <SettingsRow
            icon={<Box sx={{ width: 24 }} />}
            title="Back up over"
            subtitle="Wi-Fi only"
            trailing={
              <Switch
                checked={backupOverCellular}
                onChange={(e) => setBackupOverCellular(e.target.checked)}
                size="small"
              />
            }
          />
          <Divider sx={{ ml: 7 }} />
          <SettingsRow
            icon={<Box sx={{ width: 24 }} />}
            title="Include videos"
            subtitle="~320 MB additional storage"
            trailing={
              <Switch
                checked={includeVideos}
                onChange={(e) => setIncludeVideos(e.target.checked)}
                size="small"
              />
            }
          />
        </Box>

        {/* Encryption Section */}
        <Typography
          variant="caption"
          color="primary"
          sx={{ px: 2, pt: 2, pb: 0.5, display: "block", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}
        >
          Backup Security
        </Typography>

        <Box sx={{ bgcolor: "surface.main", mx: 0 }}>
          <SettingsRow
            icon={<LockIcon />}
            title="End-to-end encrypted backup"
            subtitle="Your backup is not end-to-end encrypted"
            onClick={() => navigate("EncryptedBackupSetupScreen")}
          />
        </Box>

        {/* Storage Section */}
        <Typography
          variant="caption"
          color="primary"
          sx={{ px: 2, pt: 2, pb: 0.5, display: "block", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}
        >
          Storage
        </Typography>

        <Box sx={{ bgcolor: "surface.main", mx: 0 }}>
          <SettingsRow
            icon={<StorageIcon />}
            title="Manage storage"
            subtitle="Free up space on your device"
            onClick={() => navigate("StorageSettingsScreen")}
          />
          <Divider sx={{ ml: 7 }} />
          <SettingsRow
            icon={<WifiIcon />}
            title="Network usage"
            subtitle="Wi-Fi: 1.8 GB · Cellular: 234 MB"
            onClick={() => {}}
          />
        </Box>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ px: 2, py: 2, display: "block", lineHeight: 1.5 }}
        >
          Messages and calls are end-to-end encrypted. Only you and the people you message can read or listen to them.
        </Typography>
      </Box>
    </Box>
  );
}