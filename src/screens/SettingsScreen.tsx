import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListItemButton from "@mui/material/ListItemButton";
import Paper from "@mui/material/Paper";
import InputBase from "@mui/material/InputBase";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloseIcon from "@mui/icons-material/Close";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SecurityIcon from "@mui/icons-material/Security";
import LockIcon from "@mui/icons-material/Lock";
import FaceIcon from "@mui/icons-material/Face";
import ChatIcon from "@mui/icons-material/Chat";
import NotificationsIcon from "@mui/icons-material/Notifications";
import StorageIcon from "@mui/icons-material/Storage";
import LanguageIcon from "@mui/icons-material/Language";
import HelpIcon from "@mui/icons-material/Help";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import PaymentIcon from "@mui/icons-material/Payment";
import DevicesIcon from "@mui/icons-material/Devices";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PaletteIcon from "@mui/icons-material/Palette";

const USER = {
  name: "Maria Santos",
  about: "Living life one coffee at a time ☕",
  phone: "+44 7911 123456",
  avatar: "https://picsum.photos/seed/maria/200/200",
};

const SETTINGS_ITEMS = [
  { id: "account", label: "Account", subtitle: "Security notifications, change number, delete account", icon: <AccountCircleIcon />, screen: "DeleteAccountScreen", color: "#25D366" },
  { id: "privacy", label: "Privacy", subtitle: "Last seen, profile photo, status", icon: <LockIcon />, screen: "PrivacySettingsScreen", color: "#34B7F1" },
  { id: "avatar", label: "Avatar", subtitle: "Create or edit your avatar", icon: <FaceIcon />, screen: "AvatarEditorScreen", color: "#FF6B6B" },
  { id: "chats", label: "Chats", subtitle: "Theme, wallpaper, chat backup", icon: <ChatIcon />, screen: "BackupStorageScreen", color: "#FFD93D" },
  { id: "notifications", label: "Notifications", subtitle: "Message, group & call tones", icon: <NotificationsIcon />, screen: "NotificationSettingsScreen", color: "#6BCB77" },
  { id: "storage", label: "Storage and data", subtitle: "Network usage, auto-download", icon: <StorageIcon />, screen: "StorageSettingsScreen", color: "#4D96FF" },
  { id: "appearance", label: "Appearance", subtitle: "Theme, font size, wallpaper", icon: <PaletteIcon />, screen: "AppearanceSettingsScreen", color: "#C77DFF" },
  { id: "language", label: "App language", subtitle: "English (UK)", icon: <LanguageIcon />, screen: "SettingsScreen", color: "#F4A261" },
  { id: "linked", label: "Linked devices", subtitle: "Link a device, manage linked devices", icon: <DevicesIcon />, screen: "LinkedDevicesScreen", color: "#E9C46A" },
  { id: "payments", label: "Payments", subtitle: "Manage payment methods", icon: <PaymentIcon />, screen: "PaymentHomeScreen", color: "#2EC4B6" },
  { id: "help", label: "Help", subtitle: "FAQ, contact us, privacy policy", icon: <HelpIcon />, screen: "HelpCenterScreen", color: "#8ECAE6" },
  { id: "invite", label: "Invite a friend", subtitle: "Share WhatsApp link", icon: <PersonAddIcon />, screen: "HomeScreen", color: "#25D366" },
  { id: "delete", label: "Delete account", subtitle: "Delete your account and data", icon: <DeleteIcon />, screen: "DeleteAccountScreen", color: "#FF4444" },
];

export default function SettingsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [searchActive, setSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bannerVisible, setBannerVisible] = useState(true);

  const filteredItems = searchQuery.trim()
    ? SETTINGS_ITEMS.filter(
        (item) =>
          item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : SETTINGS_ITEMS;

  const handleSearchClose = () => {
    setSearchActive(false);
    setSearchQuery("");
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21", overflow: "hidden" }}>
      {/* App Bar */}
      <Box sx={{ bgcolor: "#1F2C34", px: 2, pt: 5, pb: 1.5, flexShrink: 0 }}>
        {searchActive ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton onClick={handleSearchClose} sx={{ color: "#aaa", p: 1 }}>
              <ArrowBackIcon />
            </IconButton>
            <InputBase
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search settings..."
              sx={{
                flex: 1,
                color: "#fff",
                fontSize: "1rem",
                "& input::placeholder": { color: "#aaa" },
              }}
            />
            {searchQuery && (
              <IconButton onClick={() => setSearchQuery("")} sx={{ color: "#aaa", p: 1 }}>
                <CloseIcon />
              </IconButton>
            )}
          </Box>
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Typography variant="h5" sx={{ color: "#fff", fontWeight: 700, fontSize: "1.4rem" }}>
              Settings
            </Typography>
            <IconButton onClick={() => setSearchActive(true)} sx={{ color: "#aaa", p: 1 }}>
              <SearchIcon />
            </IconButton>
          </Box>
        )}
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Profile Card */}
        {!searchActive && (
          <ListItemButton
            onClick={() => navigate("MyProfileScreen")}
            sx={{
              bgcolor: "#1F2C34",
              px: 2,
              py: 2,
              mb: 0.5,
              "&:hover": { bgcolor: alpha("#fff", 0.05) },
            }}
          >
            <Box sx={{ position: "relative", mr: 2, flexShrink: 0 }}>
              <Avatar
                src={USER.avatar}
                sx={{ width: 64, height: 64, border: "2px solid #25D366" }}
              />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem", mb: 0.25 }}>
                {USER.name}
              </Typography>
              <Typography sx={{ color: "#8696A0", fontSize: "0.875rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {USER.about}
              </Typography>
              <Typography sx={{ color: "#8696A0", fontSize: "0.8rem", mt: 0.25 }}>
                {USER.phone}
              </Typography>
            </Box>
          </ListItemButton>
        )}

        {/* Banner */}
        {!searchActive && bannerVisible && (
          <Box
            sx={{
              mx: 2,
              mt: 1,
              mb: 0.5,
              p: 1.5,
              borderRadius: 2,
              bgcolor: alpha("#25D366", 0.15),
              border: `1px solid ${alpha("#25D366", 0.3)}`,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <CheckCircleIcon sx={{ color: "#25D366", fontSize: 20, flexShrink: 0 }} />
            <Typography sx={{ color: "#E9EDEF", fontSize: "0.8rem", flex: 1 }}>
              Your messages are end-to-end encrypted. Tap to learn more.
            </Typography>
            <IconButton
              size="small"
              onClick={() => setBannerVisible(false)}
              sx={{ color: "#8696A0", p: 0.5 }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        )}

        {/* Settings List */}
        <Box sx={{ mt: 1 }}>
          {searchQuery.trim() && filteredItems.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 6 }}>
              <SearchIcon sx={{ fontSize: 48, color: "#8696A0", mb: 2 }} />
              <Typography sx={{ color: "#8696A0", fontSize: "1rem" }}>
                No settings found for "{searchQuery}"
              </Typography>
            </Box>
          ) : (
            <List disablePadding>
              {filteredItems.map((item, index) => (
                <React.Fragment key={item.id}>
                  <ListItemButton
                    onClick={() => navigate(item.screen)}
                    sx={{
                      px: 2,
                      py: 1.25,
                      minHeight: 56,
                      bgcolor: index % 2 === 0 ? "#1F2C34" : "#161D22",
                      "&:hover": { bgcolor: alpha("#fff", 0.05) },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 48 }}>
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          bgcolor: alpha(item.color, 0.15),
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          "& svg": { fontSize: 20, color: item.color },
                        }}
                      >
                        {item.icon}
                      </Box>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography sx={{ color: "#E9EDEF", fontSize: "0.95rem", fontWeight: 500 }}>
                          {item.label}
                        </Typography>
                      }
                      secondary={
                        <Typography sx={{ color: "#8696A0", fontSize: "0.78rem" }}>
                          {item.subtitle}
                        </Typography>
                      }
                    />
                    {item.id === "language" && (
                      <Typography sx={{ color: "#25D366", fontSize: "0.8rem", mr: 1 }}>
                        English (UK)
                      </Typography>
                    )}
                  </ListItemButton>
                  {index < filteredItems.length - 1 && (
                    <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 8 }} />
                  )}
                </React.Fragment>
              ))}
            </List>
          )}
        </Box>

        {/* Version info */}
        {!searchActive && (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <Typography sx={{ color: "#8696A0", fontSize: "0.75rem" }}>
              WhatsApp from Meta
            </Typography>
            <Typography sx={{ color: "#8696A0", fontSize: "0.75rem", mt: 0.5 }}>
              Version 2.24.8.73
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}