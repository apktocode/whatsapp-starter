import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";
import Paper from "@mui/material/Paper";
import { AppToolbar } from "../components/AppToolbar";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import ChatIcon from "@mui/icons-material/Chat";
import SecurityIcon from "@mui/icons-material/Security";
import LockIcon from "@mui/icons-material/Lock";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ShieldIcon from "@mui/icons-material/Shield";
import { alpha } from "@mui/material/styles";

const CATEGORIES = [
  {
    id: "personal-info",
    icon: VisibilityIcon,
    title: "Who can see my personal info",
    description: "Control who sees your profile photo, About, and status",
    target: "PrivacySettingsScreen",
    color: "#25D366",
  },
  {
    id: "contact",
    icon: PersonAddIcon,
    title: "Who can contact me",
    description: "Decide who can message or call you",
    target: "PrivacySettingsScreen",
    color: "#34B7F1",
  },
  {
    id: "messages",
    icon: ChatIcon,
    title: "How your messages are handled",
    description: "Manage read receipts and disappearing messages",
    target: "PrivacySettingsScreen",
    color: "#9C27B0",
  },
  {
    id: "more-privacy",
    icon: SecurityIcon,
    title: "More privacy settings",
    description: "Groups, live location, blocked contacts",
    target: "BlockedContactsScreen",
    color: "#FF9800",
  },
  {
    id: "more-security",
    icon: LockIcon,
    title: "More security settings",
    description: "Two-step verification, passkeys, linked devices",
    target: "TwoStepVerificationScreen",
    color: "#F44336",
  },
];

export default function PrivacyCheckupScreen({ navigate }: { navigate: (screen: string) => void }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default" }}>
      <AppToolbar title="Privacy Checkup" onBack={() => navigate("SettingsScreen")} />

      {/* Illustration */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 4,
          px: 3,
          background: "linear-gradient(180deg, rgba(37,211,102,0.12) 0%, transparent 100%)",
        }}
      >
        <Box
          sx={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            bgcolor: alpha("#25D366", 0.15),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <ShieldIcon sx={{ fontSize: 56, color: "#25D366" }} />
        </Box>
        <Typography variant="h6" sx={{ color: "text.primary", fontWeight: 700, textAlign: "center" }}>
          Review your privacy
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", textAlign: "center", mt: 0.5, maxWidth: 280 }}>
          Check and update your privacy and security settings to make sure they are right for you.
        </Typography>
      </Box>

      {/* Category Cards */}
      <Box sx={{ px: 2, pb: 3 }}>
        <Paper
          elevation={0}
          sx={{
            borderRadius: 3,
            overflow: "hidden",
            bgcolor: "background.paper",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <List disablePadding>
            {CATEGORIES.map((cat, idx) => {
              const IconComp = cat.icon;
              return (
                <ListItem
                  key={cat.id}
                  onClick={() => navigate(cat.target)}
                  sx={{
                    py: 2,
                    px: 2,
                    cursor: "pointer",
                    borderBottom: idx < CATEGORIES.length - 1 ? "1px solid" : "none",
                    borderColor: "divider",
                    "&:active": { bgcolor: "action.selected" },
                    minHeight: 72,
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 48 }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        bgcolor: alpha(cat.color, 0.15),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <IconComp sx={{ fontSize: 22, color: cat.color }} />
                    </Box>
                  </ListItemIcon>
                  <ListItemText
                    primary={cat.title}
                    secondary={cat.description}
                    primaryTypographyProps={{
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      color: "text.primary",
                    }}
                    secondaryTypographyProps={{
                      fontSize: "0.8rem",
                      color: "text.secondary",
                      mt: 0.25,
                    }}
                  />
                  <ChevronRightIcon sx={{ color: "text.disabled", ml: 1 }} />
                </ListItem>
              );
            })}
          </List>
        </Paper>
      </Box>
    </Box>
  );
}