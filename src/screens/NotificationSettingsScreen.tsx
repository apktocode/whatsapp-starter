import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Switch from "@mui/material/Switch";
import Divider from "@mui/material/Divider";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MessageIcon from "@mui/icons-material/Message";
import GroupIcon from "@mui/icons-material/Group";
import CallIcon from "@mui/icons-material/Call";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VibrationIcon from "@mui/icons-material/Vibration";
import DoNotDisturbIcon from "@mui/icons-material/DoNotDisturb";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const TONE_OPTIONS = ["Default", "Silent", "Chime", "Marimba", "Note", "Pulse", "Synth"];

function SectionHeader({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <Box sx={{ px: 3, pt: 2.5, pb: 1, display: "flex", alignItems: "center", gap: 1.5 }}>
      <Box sx={{ color: "#25D366" }}>{icon}</Box>
      <Typography sx={{ color: "#25D366", fontSize: "0.78rem", fontWeight: 600, letterSpacing: 0.5 }}>
        {label}
      </Typography>
    </Box>
  );
}

function ToggleRow({
  label,
  subtitle,
  checked,
  onChange,
}: {
  label: string;
  subtitle?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <Box sx={{ px: 3, py: 1.5, display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 56 }}>
      <Box sx={{ flex: 1, pr: 2 }}>
        <Typography sx={{ color: "#E9EDEF", fontSize: "0.95rem" }}>{label}</Typography>
        {subtitle && (
          <Typography sx={{ color: "#8696A0", fontSize: "0.78rem", mt: 0.25 }}>{subtitle}</Typography>
        )}
      </Box>
      <Switch
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        sx={{
          "& .MuiSwitch-switchBase.Mui-checked": { color: "#25D366" },
          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#25D366" },
        }}
      />
    </Box>
  );
}

function SelectRow({ label, value, onClick }: { label: string; value: string; onClick: () => void }) {
  return (
    <ListItemButton onClick={onClick} sx={{ px: 3, py: 1.5, minHeight: 56, "&:hover": { bgcolor: alpha("#fff", 0.04) } }}>
      <ListItemText
        primary={<Typography sx={{ color: "#E9EDEF", fontSize: "0.95rem" }}>{label}</Typography>}
        secondary={<Typography sx={{ color: "#8696A0", fontSize: "0.78rem" }}>{value}</Typography>}
      />
      <ChevronRightIcon sx={{ color: "#8696A0" }} />
    </ListItemButton>
  );
}

export default function NotificationSettingsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [msgTones, setMsgTones] = useState(true);
  const [msgVibrate, setMsgVibrate] = useState(true);
  const [msgPopup, setMsgPopup] = useState(true);
  const [groupTones, setGroupTones] = useState(true);
  const [groupVibrate, setGroupVibrate] = useState(false);
  const [groupPopup, setGroupPopup] = useState(false);
  const [callRingtone, setCallRingtone] = useState(true);
  const [callVibrate, setCallVibrate] = useState(true);
  const [reactionNotif, setReactionNotif] = useState(true);
  const [doNotDisturb, setDoNotDisturb] = useState(false);
  const [msgTone, setMsgTone] = useState("Default");
  const [groupTone, setGroupTone] = useState("Chime");
  const [callTone, setCallTone] = useState("Marimba");

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      {/* Header */}
      <Box sx={{ bgcolor: "#1F2C34", px: 1, pt: 5, pb: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton onClick={() => navigate("SettingsScreen")} sx={{ color: "#aaa" }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: "1.1rem" }}>
          Notifications
        </Typography>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Global Toggle */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 1 }}>
          <SectionHeader icon={<NotificationsIcon />} label="GENERAL" />
          <ToggleRow
            label="Notifications"
            subtitle="Enable or disable all notifications"
            checked={notifEnabled}
            onChange={setNotifEnabled}
          />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <ToggleRow
            label="Do not disturb"
            subtitle="Silence all notifications"
            checked={doNotDisturb}
            onChange={setDoNotDisturb}
          />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <ToggleRow
            label="Reaction notifications"
            subtitle="Get notified when someone reacts to your message"
            checked={reactionNotif}
            onChange={setReactionNotif}
          />
        </Box>

        {/* Messages */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 1 }}>
          <SectionHeader icon={<MessageIcon />} label="MESSAGES" />
          <ToggleRow label="Notification tone" checked={msgTones} onChange={setMsgTones} />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <SelectRow label="Tone" value={msgTone} onClick={() => setMsgTone(TONE_OPTIONS[(TONE_OPTIONS.indexOf(msgTone) + 1) % TONE_OPTIONS.length])} />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <ToggleRow label="Vibrate" checked={msgVibrate} onChange={setMsgVibrate} />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <ToggleRow label="Popup notification" subtitle="Show preview in popup when screen is on" checked={msgPopup} onChange={setMsgPopup} />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <SelectRow
            label="Notification light"
            value="Green"
            onClick={() => {}}
          />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <ListItemButton
            onClick={() => navigate("HomeScreen")}
            sx={{ px: 3, py: 1.5, "&:hover": { bgcolor: alpha("#fff", 0.04) } }}
          >
            <ListItemText
              primary={<Typography sx={{ color: "#E9EDEF", fontSize: "0.95rem" }}>Muted chats</Typography>}
              secondary={<Typography sx={{ color: "#8696A0", fontSize: "0.78rem" }}>Manage muted conversations</Typography>}
            />
            <ChevronRightIcon sx={{ color: "#8696A0" }} />
          </ListItemButton>
        </Box>

        {/* Groups */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 1 }}>
          <SectionHeader icon={<GroupIcon />} label="GROUPS" />
          <ToggleRow label="Notification tone" checked={groupTones} onChange={setGroupTones} />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <SelectRow label="Tone" value={groupTone} onClick={() => setGroupTone(TONE_OPTIONS[(TONE_OPTIONS.indexOf(groupTone) + 1) % TONE_OPTIONS.length])} />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <ToggleRow label="Vibrate" checked={groupVibrate} onChange={setGroupVibrate} />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <ToggleRow label="Popup notification" checked={groupPopup} onChange={setGroupPopup} />
        </Box>

        {/* Calls */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 1 }}>
          <SectionHeader icon={<CallIcon />} label="CALLS" />
          <ToggleRow label="Ringtone" checked={callRingtone} onChange={setCallRingtone} />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <SelectRow label="Ringtone" value={callTone} onClick={() => setCallTone(TONE_OPTIONS[(TONE_OPTIONS.indexOf(callTone) + 1) % TONE_OPTIONS.length])} />
          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />
          <ToggleRow label="Vibrate" checked={callVibrate} onChange={setCallVibrate} />
        </Box>

        {/* Priority */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 3 }}>
          <SectionHeader icon={<NotificationsActiveIcon />} label="PRIORITY NOTIFICATIONS" />
          <ListItemButton
            onClick={() => navigate("HomeScreen")}
            sx={{ px: 3, py: 1.5, "&:hover": { bgcolor: alpha("#fff", 0.04) } }}
          >
            <ListItemText
              primary={<Typography sx={{ color: "#E9EDEF", fontSize: "0.95rem" }}>Priority contacts</Typography>}
              secondary={<Typography sx={{ color: "#8696A0", fontSize: "0.78rem" }}>Always notify from priority contacts</Typography>}
            />
            <ChevronRightIcon sx={{ color: "#8696A0" }} />
          </ListItemButton>
        </Box>
      </Box>
    </Box>
  );
}