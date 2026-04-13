import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";
import Switch from "@mui/material/Switch";
import Divider from "@mui/material/Divider";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Paper from "@mui/material/Paper";
import Avatar from "@mui/material/Avatar";
import { useState } from "react";
import { AppToolbar } from "../components/AppToolbar";
import LockIcon from "@mui/icons-material/Lock";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import PhonelinkLockIcon from "@mui/icons-material/PhonelinkLock";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { alpha } from "@mui/material/styles";

export default function ChatLockSettingsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [lockEnabled, setLockEnabled] = useState(true);
  const [hideChats, setHideChats] = useState(false);
  const [linkedLock, setLinkedLock] = useState(true);
  const [snackbar, setSnackbar] = useState<string | null>(null);

  const handleLockToggle = () => {
    const next = !lockEnabled;
    setLockEnabled(next);
    setSnackbar(next ? "Chat locked" : "Chat unlocked");
  };

  const handleHideToggle = () => {
    if (!hideChats) {
      navigate("HideLockChatsScreen");
    } else {
      setHideChats(false);
      setSnackbar("Locked chats visible in chat list");
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default" }}>
      <AppToolbar title="Chat Lock" onBack={() => navigate("PrivacySettingsScreen")} />

      <Box sx={{ flex: 1, overflowY: "auto", pb: 3 }}>
        {/* Profile area */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 3,
            background: "linear-gradient(180deg, rgba(37,211,102,0.1) 0%, transparent 100%)",
          }}
        >
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              bgcolor: alpha("#25D366", 0.15),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 1.5,
            }}
          >
            <LockIcon sx={{ fontSize: 40, color: "#25D366" }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
            Chat Lock
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", textAlign: "center", px: 4, mt: 0.5, fontSize: "0.82rem" }}>
            Lock individual chats with your device biometrics
          </Typography>
        </Box>

        {/* Main lock settings */}
        <Paper
          elevation={0}
          sx={{ mx: 2, mb: 2, borderRadius: 3, overflow: "hidden", bgcolor: "background.paper", border: "1px solid", borderColor: "divider" }}
        >
          <List disablePadding>
            <ListItem
              onClick={handleLockToggle}
              sx={{ py: 1.75, px: 2, cursor: "pointer", "&:active": { bgcolor: "action.selected" }, minHeight: 64 }}
            >
              <ListItemIcon sx={{ minWidth: 44 }}>
                <FingerprintIcon sx={{ color: "#25D366", fontSize: 26 }} />
              </ListItemIcon>
              <ListItemText
                primary="Lock with Face ID"
                secondary="Use biometrics to unlock chats"
                primaryTypographyProps={{ fontWeight: 600, fontSize: "0.95rem" }}
                secondaryTypographyProps={{ fontSize: "0.8rem" }}
              />
              <Switch
                checked={lockEnabled}
                onChange={handleLockToggle}
                onClick={(e) => e.stopPropagation()}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": { color: "#25D366" },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#25D366" },
                }}
              />
            </ListItem>

            {lockEnabled && (
              <>
                <Divider component="li" sx={{ ml: 7 }} />
                <ListItem
                  onClick={handleHideToggle}
                  sx={{ py: 1.75, px: 2, cursor: "pointer", "&:active": { bgcolor: "action.selected" }, minHeight: 64 }}
                >
                  <ListItemIcon sx={{ minWidth: 44 }}>
                    <VisibilityOffIcon sx={{ color: "#9C27B0", fontSize: 26 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Hide locked chats"
                    secondary="Locked chats won't appear in your chat list. Open them from Settings."
                    primaryTypographyProps={{ fontWeight: 600, fontSize: "0.95rem" }}
                    secondaryTypographyProps={{ fontSize: "0.8rem", lineHeight: 1.4 }}
                  />
                  <Switch
                    checked={hideChats}
                    onChange={handleHideToggle}
                    onClick={(e) => e.stopPropagation()}
                    sx={{
                      "& .MuiSwitch-switchBase.Mui-checked": { color: "#9C27B0" },
                      "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#9C27B0" },
                    }}
                  />
                </ListItem>
              </>
            )}

            <Divider component="li" sx={{ ml: 7 }} />

            <ListItem
              onClick={() => navigate("CreateSecretCodeScreen")}
              sx={{ py: 1.75, px: 2, cursor: "pointer", "&:active": { bgcolor: "action.selected" }, minHeight: 64 }}
            >
              <ListItemIcon sx={{ minWidth: 44 }}>
                <VpnKeyIcon sx={{ color: "#FF9800", fontSize: 26 }} />
              </ListItemIcon>
              <ListItemText
                primary="Secret code"
                secondary="Add a secret code"
                primaryTypographyProps={{ fontWeight: 600, fontSize: "0.95rem" }}
                secondaryTypographyProps={{ fontSize: "0.8rem" }}
              />
              <ChevronRightIcon sx={{ color: "text.disabled" }} />
            </ListItem>
          </List>
        </Paper>

        {/* Linked account section */}
        <Typography variant="caption" sx={{ px: 2, pb: 0.5, display: "block", color: "#25D366", fontWeight: 700, textTransform: "uppercase", fontSize: "0.72rem", letterSpacing: 0.8 }}>
          Companion devices
        </Typography>
        <Paper
          elevation={0}
          sx={{ mx: 2, mb: 2, borderRadius: 3, overflow: "hidden", bgcolor: "background.paper", border: "1px solid", borderColor: "divider" }}
        >
          <List disablePadding>
            <ListItem
              sx={{ py: 1.75, px: 2, minHeight: 64 }}
            >
              <ListItemIcon sx={{ minWidth: 44 }}>
                <PhonelinkLockIcon sx={{ color: "#34B7F1", fontSize: 26 }} />
              </ListItemIcon>
              <ListItemText
                primary="Lock on companion devices"
                secondary="Your locked chats will also be locked on devices linked to your account."
                primaryTypographyProps={{ fontWeight: 600, fontSize: "0.95rem" }}
                secondaryTypographyProps={{ fontSize: "0.8rem", lineHeight: 1.4 }}
              />
              <Switch
                checked={linkedLock}
                onChange={() => setLinkedLock((v) => !v)}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": { color: "#34B7F1" },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#34B7F1" },
                }}
              />
            </ListItem>
          </List>
        </Paper>

        {/* Learn more */}
        <Box
          sx={{
            mx: 2,
            p: 2,
            borderRadius: 2,
            bgcolor: alpha("#34B7F1", 0.08),
            border: "1px solid",
            borderColor: alpha("#34B7F1", 0.2),
            display: "flex",
            gap: 1.5,
            alignItems: "flex-start",
          }}
        >
          <InfoOutlinedIcon sx={{ fontSize: 20, color: "#34B7F1", mt: 0.25, flexShrink: 0 }} />
          <Box>
            <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.82rem", lineHeight: 1.5 }}>
              Chat Lock uses your device biometrics or PIN to protect individual chats. Locked chats are still end-to-end encrypted.{" "}
              <Typography
                component="span"
                variant="body2"
                onClick={() => navigate("HelpCenterScreen")}
                sx={{ color: "#25D366", fontWeight: 600, cursor: "pointer", fontSize: "0.82rem" }}
              >
                Learn more
              </Typography>
            </Typography>
          </Box>
        </Box>

        {/* User profile thumbnail */}
        <Box sx={{ mt: 3, mx: 2, display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar src="https://picsum.photos/seed/profile/80/80" sx={{ width: 48, height: 48 }} />
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, color: "text.primary" }}>Alex Johnson</Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>+1 (555) 123-4567</Typography>
          </Box>
        </Box>
      </Box>

      <Snackbar
        open={Boolean(snackbar)}
        autoHideDuration={2500}
        onClose={() => setSnackbar(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" onClose={() => setSnackbar(null)} sx={{ bgcolor: "#25D366" }}>
          {snackbar}
        </Alert>
      </Snackbar>
    </Box>
  );
}