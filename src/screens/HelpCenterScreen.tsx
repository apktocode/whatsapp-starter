import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ChatIcon from "@mui/icons-material/Chat";
import CallIcon from "@mui/icons-material/Call";
import PaymentIcon from "@mui/icons-material/Payment";
import GroupIcon from "@mui/icons-material/Group";
import SecurityIcon from "@mui/icons-material/Security";
import HelpIcon from "@mui/icons-material/Help";
import BugReportIcon from "@mui/icons-material/BugReport";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";

const topics = [
  { id: "Account", icon: <AccountCircleIcon sx={{ color: "#00A884" }} />, label: "Account" },
  { id: "Chats", icon: <ChatIcon sx={{ color: "#00A884" }} />, label: "Chats" },
  { id: "Calls", icon: <CallIcon sx={{ color: "#00A884" }} />, label: "Calls" },
  { id: "Payments", icon: <PaymentIcon sx={{ color: "#00A884" }} />, label: "Payments" },
  { id: "Groups", icon: <GroupIcon sx={{ color: "#00A884" }} />, label: "Groups" },
  { id: "Privacy & Security", icon: <SecurityIcon sx={{ color: "#00A884" }} />, label: "Privacy & Security" },
  { id: "General", icon: <HelpIcon sx={{ color: "#00A884" }} />, label: "General" },
];

export default function HelpCenterScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      <AppBar position="static" sx={{ bgcolor: "#1F2C34", boxShadow: "none" }}>
        <Toolbar>
          <IconButton edge="start" onClick={() => navigate("SettingsScreen")} sx={{ color: "#AEBAC1", mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 600, fontSize: "1.1rem" }}>
            Help
          </Typography>
          <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ color: "#AEBAC1" }}>
            <MoreVertIcon />
          </IconButton>
          <Menu
            anchorEl={menuAnchor}
            open={Boolean(menuAnchor)}
            onClose={() => setMenuAnchor(null)}
            PaperProps={{ sx: { bgcolor: "#233138", color: "#E9EDEF" } }}
          >
            <MenuItem onClick={() => { setMenuAnchor(null); navigate("ContactUsScreen"); }} sx={{ color: "#E9EDEF", minWidth: 160 }}>
              Contact us
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflow: "auto" }}>
        {/* Hero banner */}
        <Box
          sx={{
            bgcolor: "#1F2C34",
            px: 3,
            py: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            borderBottom: "1px solid #2A3942",
          }}
        >
          <Box
            sx={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              bgcolor: "#00A884",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <HelpIcon sx={{ color: "#111B21", fontSize: 36 }} />
          </Box>
          <Typography variant="h5" sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 700, mb: 1 }}>
            How can we help?
          </Typography>
          <Typography variant="body2" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.9rem", lineHeight: 1.6 }}>
            Browse topics below or contact us directly for support.
          </Typography>
        </Box>

        {/* Topics */}
        <Box sx={{ px: 2, pt: 2, pb: 1 }}>
          <Typography variant="caption" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: 0.8 }}>
            Browse Topics
          </Typography>
        </Box>
        <List disablePadding>
          {topics.map((topic, i) => (
            <Box key={topic.id}>
              <ListItem
                onClick={() => navigate("ContactUsScreen")}
                sx={{
                  cursor: "pointer",
                  py: 1.5,
                  px: 2,
                  minHeight: 56,
                  "&:hover": { bgcolor: "#1F2C34" },
                  "&:active": { bgcolor: "#2A3942" },
                }}
              >
                <ListItemIcon sx={{ minWidth: 44 }}>
                  {topic.icon}
                </ListItemIcon>
                <ListItemText
                  primary={topic.label}
                  primaryTypographyProps={{
                    sx: { color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.95rem" },
                  }}
                />
                <ChevronRightIcon sx={{ color: "#8696A0" }} />
              </ListItem>
              {i < topics.length - 1 && <Divider sx={{ bgcolor: "#2A3942", ml: 7 }} />}
            </Box>
          ))}
        </List>

        {/* Action Buttons */}
        <Box sx={{ px: 2, pt: 3, pb: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<ContactSupportIcon />}
            onClick={() => navigate("ContactUsScreen")}
            sx={{
              color: "#00A884",
              borderColor: "#00A884",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              borderRadius: 6,
              py: 1.5,
              textTransform: "none",
              "&:hover": { bgcolor: "rgba(0,168,132,0.08)", borderColor: "#06CF9C" },
            }}
          >
            Contact us
          </Button>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<BugReportIcon />}
            onClick={() => navigate("ReportProblemScreen")}
            sx={{
              color: "#8696A0",
              borderColor: "#2A3942",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              borderRadius: 6,
              py: 1.5,
              textTransform: "none",
              "&:hover": { bgcolor: "rgba(134,150,160,0.08)", borderColor: "#8696A0" },
            }}
          >
            Report a problem
          </Button>
        </Box>

        {/* App info */}
        <Box sx={{ px: 2, pb: 4, textAlign: "center" }}>
          <Typography variant="caption" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.75rem" }}>
            WhatsApp from Meta · Version 2.24.11.75
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}