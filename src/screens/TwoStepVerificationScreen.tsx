import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";
import Divider from "@mui/material/Divider";
import Chip from "@mui/material/Chip";
import { AppToolbar } from "../components/AppToolbar";
import LockIcon from "@mui/icons-material/Lock";
import EmailIcon from "@mui/icons-material/Email";
import KeyIcon from "@mui/icons-material/Key";
import PhonelinkIcon from "@mui/icons-material/Phonelink";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { alpha } from "@mui/material/styles";

export default function TwoStepVerificationScreen({ navigate }: { navigate: (screen: string) => void }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default" }}>
      <AppToolbar title="Two-step verification" onBack={() => navigate("PrivacySettingsScreen")} />

      <Box sx={{ flex: 1, overflowY: "auto", pb: 3 }}>
        {/* Status Banner */}
        <Box
          sx={{
            mx: 2,
            mt: 2,
            p: 2.5,
            borderRadius: 3,
            background: "linear-gradient(135deg, rgba(37,211,102,0.2) 0%, rgba(37,211,102,0.08) 100%)",
            border: "1px solid",
            borderColor: alpha("#25D366", 0.3),
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <CheckCircleIcon sx={{ fontSize: 36, color: "#25D366" }} />
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#25D366" }}>
              Two-step verification is on
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.8rem" }}>
              Your account has extra protection
            </Typography>
          </Box>
          <Chip label="Enabled" size="small" sx={{ ml: "auto", bgcolor: "#25D366", color: "#fff", fontWeight: 700 }} />
        </Box>

        {/* Description */}
        <Typography variant="body2" sx={{ px: 2, pt: 2, pb: 1.5, color: "text.secondary", lineHeight: 1.6 }}>
          Two-step verification adds an extra layer of security to your WhatsApp account. When you register your phone number with WhatsApp again, you will be asked to enter your PIN.
        </Typography>

        {/* Settings rows */}
        <Paper
          elevation={0}
          sx={{
            mx: 2,
            mt: 1,
            borderRadius: 3,
            overflow: "hidden",
            bgcolor: "background.paper",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <List disablePadding>
            <ListItem
              onClick={() => {}}
              sx={{ py: 1.75, px: 2, cursor: "pointer", "&:active": { bgcolor: "action.selected" }, minHeight: 60 }}
            >
              <ListItemIcon sx={{ minWidth: 44 }}>
                <KeyIcon sx={{ color: "#25D366" }} />
              </ListItemIcon>
              <ListItemText
                primary="Change PIN"
                secondary="Update your 6-digit PIN"
                primaryTypographyProps={{ fontWeight: 600, fontSize: "0.95rem" }}
                secondaryTypographyProps={{ fontSize: "0.8rem" }}
              />
              <ChevronRightIcon sx={{ color: "text.disabled" }} />
            </ListItem>

            <Divider component="li" sx={{ ml: 7 }} />

            <ListItem
              onClick={() => {}}
              sx={{ py: 1.75, px: 2, cursor: "pointer", "&:active": { bgcolor: "action.selected" }, minHeight: 60 }}
            >
              <ListItemIcon sx={{ minWidth: 44 }}>
                <EmailIcon sx={{ color: "#34B7F1" }} />
              </ListItemIcon>
              <ListItemText
                primary="Recovery email"
                secondary="alex.johnson@gmail.com"
                primaryTypographyProps={{ fontWeight: 600, fontSize: "0.95rem" }}
                secondaryTypographyProps={{ fontSize: "0.8rem" }}
              />
              <ChevronRightIcon sx={{ color: "text.disabled" }} />
            </ListItem>

            <Divider component="li" sx={{ ml: 7 }} />

            <ListItem
              onClick={() => navigate("LinkedDevicesScreen")}
              sx={{ py: 1.75, px: 2, cursor: "pointer", "&:active": { bgcolor: "action.selected" }, minHeight: 60 }}
            >
              <ListItemIcon sx={{ minWidth: 44 }}>
                <PhonelinkIcon sx={{ color: "#9C27B0" }} />
              </ListItemIcon>
              <ListItemText
                primary="Passkeys"
                secondary="Not set up"
                primaryTypographyProps={{ fontWeight: 600, fontSize: "0.95rem" }}
                secondaryTypographyProps={{ fontSize: "0.8rem" }}
              />
              <ChevronRightIcon sx={{ color: "text.disabled" }} />
            </ListItem>
          </List>
        </Paper>

        {/* Disable Button */}
        <Box sx={{ mx: 2, mt: 3 }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => {}}
            sx={{
              borderColor: "#F44336",
              color: "#F44336",
              borderRadius: 3,
              py: 1.5,
              fontWeight: 700,
              "&:hover": { borderColor: "#F44336", bgcolor: alpha("#F44336", 0.08) },
            }}
          >
            Turn off two-step verification
          </Button>
        </Box>

        {/* Info */}
        <Box
          sx={{
            mx: 2,
            mt: 2,
            p: 2,
            borderRadius: 2,
            bgcolor: alpha("#FF9800", 0.1),
            border: "1px solid",
            borderColor: alpha("#FF9800", 0.3),
          }}
        >
          <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
            <LockIcon sx={{ fontSize: 20, color: "#FF9800", mt: 0.25 }} />
            <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.82rem", lineHeight: 1.5 }}>
              If you forget your PIN, you can reset it after 7 days. During that time, you cannot verify your phone number on WhatsApp.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}