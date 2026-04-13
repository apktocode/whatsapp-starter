import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Switch from "@mui/material/Switch";
import Divider from "@mui/material/Divider";
import { useState } from "react";
import { AppToolbar } from "../components/AppToolbar";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const AUDIENCE_OPTIONS = ["Everyone", "My contacts", "My contacts except...", "Nobody"];

interface RowProps {
  label: string;
  value?: string;
  checked?: boolean;
  onToggle?: () => void;
  onTap?: () => void;
  chevron?: boolean;
}

function SettingRow({ label, value, checked, onToggle, onTap, chevron }: RowProps) {
  const isToggle = typeof checked !== "undefined";
  return (
    <ListItem
      onClick={isToggle ? onToggle : onTap}
      sx={{
        py: 1.75,
        px: 2,
        cursor: "pointer",
        minHeight: 56,
        "&:active": { bgcolor: "action.selected" },
      }}
    >
      <ListItemText
        primary={label}
        secondary={value}
        primaryTypographyProps={{ fontSize: "0.95rem", color: "text.primary" }}
        secondaryTypographyProps={{ fontSize: "0.8rem", color: "text.secondary" }}
      />
      {isToggle && (
        <Switch
          checked={checked}
          onChange={onToggle}
          onClick={(e) => e.stopPropagation()}
          sx={{
            "& .MuiSwitch-switchBase.Mui-checked": { color: "#25D366" },
            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#25D366" },
          }}
        />
      )}
      {chevron && <ChevronRightIcon sx={{ color: "text.disabled" }} />}
    </ListItem>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <Typography
      variant="caption"
      sx={{
        px: 2,
        pt: 2.5,
        pb: 0.5,
        display: "block",
        color: "#25D366",
        fontWeight: 700,
        textTransform: "uppercase",
        fontSize: "0.72rem",
        letterSpacing: 0.8,
      }}
    >
      {title}
    </Typography>
  );
}

export default function PrivacySettingsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [profilePhoto, setProfilePhoto] = useState("My contacts");
  const [about, setAbout] = useState("My contacts");
  const [status, setStatus] = useState("My contacts");
  const [lastSeen, setLastSeen] = useState("My contacts");
  const [onlineStatus, setOnlineStatus] = useState("Everyone");
  const [groups, setGroups] = useState("My contacts");
  const [readReceipts, setReadReceipts] = useState(true);
  const [disappearingMessages, setDisappearingMessages] = useState("Off");
  const [calls, setCalls] = useState("Everyone");
  const [silenceUnknown, setSilenceUnknown] = useState(false);

  void [setProfilePhoto, setAbout, setStatus, setLastSeen, setOnlineStatus, setGroups, setDisappearingMessages, setCalls];
  void AUDIENCE_OPTIONS;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default" }}>
      <AppToolbar title="Privacy" onBack={() => navigate("SettingsScreen")} />

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Who can see my personal info */}
        <SectionHeader title="Who can see my personal info" />
        <List disablePadding>
          <SettingRow label="Last seen and online" value={lastSeen} chevron onTap={() => {}} />
          <Divider component="li" sx={{ ml: 2 }} />
          <SettingRow label="Profile photo" value={profilePhoto} chevron onTap={() => {}} />
          <Divider component="li" sx={{ ml: 2 }} />
          <SettingRow label="About" value={about} chevron onTap={() => {}} />
          <Divider component="li" sx={{ ml: 2 }} />
          <SettingRow label="Status" value={status} chevron onTap={() => {}} />
          <Divider component="li" sx={{ ml: 2 }} />
          <SettingRow label="Online" value={onlineStatus} chevron onTap={() => {}} />
        </List>

        {/* Who can contact me */}
        <SectionHeader title="Who can contact me" />
        <List disablePadding>
          <SettingRow label="Everyone can message me" value={calls} chevron onTap={() => {}} />
          <Divider component="li" sx={{ ml: 2 }} />
          <SettingRow label="Silence unknown callers" checked={silenceUnknown} onToggle={() => setSilenceUnknown((v) => !v)} />
        </List>

        {/* How messages are handled */}
        <SectionHeader title="How messages are handled" />
        <List disablePadding>
          <SettingRow label="Read receipts" checked={readReceipts} onToggle={() => setReadReceipts((v) => !v)} />
          <Divider component="li" sx={{ ml: 2 }} />
          <SettingRow label="Disappearing messages" value={disappearingMessages} chevron onTap={() => {}} />
        </List>

        {/* More privacy */}
        <SectionHeader title="More privacy" />
        <List disablePadding>
          <SettingRow label="Groups" value={groups} chevron onTap={() => {}} />
          <Divider component="li" sx={{ ml: 2 }} />
          <SettingRow label="Live location" value="None shared" chevron onTap={() => {}} />
          <Divider component="li" sx={{ ml: 2 }} />
          <SettingRow label="Blocked contacts" value="3 blocked" chevron onTap={() => navigate("BlockedContactsScreen")} />
          <Divider component="li" sx={{ ml: 2 }} />
          <SettingRow label="Chat Lock" value="On" chevron onTap={() => navigate("PrivacySettingsScreen")} />
        </List>

        {/* Security */}
        <SectionHeader title="Security" />
        <List disablePadding>
          <SettingRow label="Two-step verification" value="Enabled" chevron onTap={() => navigate("TwoStepVerificationScreen")} />
          <Divider component="li" sx={{ ml: 2 }} />
          <SettingRow label="Linked devices" value="1 device" chevron onTap={() => navigate("LinkedDevicesScreen")} />
        </List>

        <Box sx={{ height: 32 }} />
      </Box>
    </Box>
  );
}