import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import Fab from "@mui/material/Fab";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import EditIcon from "@mui/icons-material/Edit";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import PencilIcon from "@mui/icons-material/Create";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import ChatIcon from "@mui/icons-material/Chat";
import NotificationsIcon from "@mui/icons-material/Notifications";
import GroupsIcon from "@mui/icons-material/Groups";
import CallIcon from "@mui/icons-material/Call";
import { alpha } from "@mui/material/styles";

const MY_STATUS = {
  id: "my",
  name: "My status",
  avatar: "https://picsum.photos/seed/me/100/100",
  time: "Tap to add status update",
  hasUpdate: false,
  viewCount: 0,
  updates: [],
};

const RECENT_UPDATES = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar: "https://picsum.photos/seed/sarah/100/100",
    time: "2 hours ago",
    unseen: 2,
    total: 4,
    preview: "https://picsum.photos/seed/sunset1/60/60",
  },
  {
    id: "2",
    name: "James Carter",
    avatar: "https://picsum.photos/seed/james/100/100",
    time: "3 hours ago",
    unseen: 1,
    total: 1,
    preview: "https://picsum.photos/seed/james2/60/60",
  },
  {
    id: "3",
    name: "Emma Williams",
    avatar: "https://picsum.photos/seed/emma/100/100",
    time: "4 hours ago",
    unseen: 3,
    total: 3,
    preview: "https://picsum.photos/seed/emma2/60/60",
  },
  {
    id: "4",
    name: "David Patel",
    avatar: "https://picsum.photos/seed/david/100/100",
    time: "5 hours ago",
    unseen: 1,
    total: 2,
    preview: "https://picsum.photos/seed/david2/60/60",
  },
  {
    id: "5",
    name: "Maria Gonzalez",
    avatar: "https://picsum.photos/seed/maria/100/100",
    time: "6 hours ago",
    unseen: 0,
    total: 2,
    preview: "https://picsum.photos/seed/maria2/60/60",
    isCloseFriends: true,
  },
];

const VIEWED_UPDATES = [
  {
    id: "6",
    name: "Alex Kim",
    avatar: "https://picsum.photos/seed/alex/100/100",
    time: "Yesterday, 11:30 PM",
    unseen: 0,
    total: 1,
    preview: "https://picsum.photos/seed/alex2/60/60",
  },
  {
    id: "7",
    name: "Priya Sharma",
    avatar: "https://picsum.photos/seed/priya/100/100",
    time: "Yesterday, 9:15 PM",
    unseen: 0,
    total: 3,
    preview: "https://picsum.photos/seed/priya2/60/60",
  },
];

const CHANNELS = [
  {
    id: "c1",
    name: "NASA",
    avatar: "https://picsum.photos/seed/nasa/100/100",
    time: "1 hour ago",
    preview: "Hubble captures stunning nebula 🌌",
    followers: "2.4M",
  },
  {
    id: "c2",
    name: "BBC News",
    avatar: "https://picsum.photos/seed/bbc/100/100",
    time: "30 min ago",
    preview: "Breaking: Major economic summit underway",
    followers: "12M",
  },
  {
    id: "c3",
    name: "National Geographic",
    avatar: "https://picsum.photos/seed/natgeo/100/100",
    time: "2 hours ago",
    preview: "Rare snow leopard spotted in Nepal 🐆",
    followers: "5.8M",
  },
];

function StatusRingItem({
  contact,
  onTap,
  isOwn = false,
}: {
  contact: typeof RECENT_UPDATES[0];
  onTap: () => void;
  isOwn?: boolean;
}) {
  const hasSeen = contact.unseen === 0;
  const ringColor = hasSeen ? "rgba(255,255,255,0.3)" : "#25D366";

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        px: 2,
        py: 1.2,
        cursor: "pointer",
        "&:active": { bgcolor: "rgba(255,255,255,0.05)" },
      }}
      onClick={onTap}
    >
      {/* Avatar with ring */}
      <Box sx={{ position: "relative", mr: 2, flexShrink: 0 }}>
        <Box
          sx={{
            width: 54,
            height: 54,
            borderRadius: "50%",
            border: `2px solid ${ringColor}`,
            padding: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Avatar src={contact.avatar} sx={{ width: 46, height: 46 }} />
        </Box>
        {isOwn && (
          <Box
            sx={{
              position: "absolute",
              bottom: -2,
              right: -2,
              width: 22,
              height: 22,
              borderRadius: "50%",
              bgcolor: "#25D366",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #111b21",
            }}
          >
            <AddIcon sx={{ color: "#fff", fontSize: 14 }} />
          </Box>
        )}
        {(contact as any).isCloseFriends && (
          <Box
            sx={{
              position: "absolute",
              bottom: -2,
              right: -2,
              width: 22,
              height: 22,
              borderRadius: "50%",
              bgcolor: "#FFD700",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #111b21",
              fontSize: 12,
            }}
          >
            ⭐
          </Box>
        )}
      </Box>
      {/* Info */}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ color: "#e9edef", fontSize: 16, fontWeight: 500 }} noWrap>
          {contact.name}
        </Typography>
        <Typography sx={{ color: hasSeen ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.6)", fontSize: 13 }} noWrap>
          {contact.time}
        </Typography>
      </Box>
      {/* Preview */}
      {(contact as any).preview && (
        <Box
          component="img"
          src={(contact as any).preview}
          alt=""
          sx={{ width: 44, height: 44, borderRadius: 1.5, objectFit: "cover", ml: 1 }}
        />
      )}
    </Box>
  );
}

export default function StatusFeedScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [addMenuAnchor, setAddMenuAnchor] = useState<null | HTMLElement>(null);

  return (
    <Box sx={{ width: "100%", height: "100dvh", bgcolor: "#111b21", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 2,
          pt: 3,
          pb: 1.5,
          bgcolor: "#1f2c34",
        }}
      >
        <Typography sx={{ color: "#e9edef", fontSize: 20, fontWeight: 700, flex: 1 }}>
          Updates
        </Typography>
        <IconButton sx={{ color: "#aebac1" }}>
          <SearchIcon />
        </IconButton>
        <IconButton
          sx={{ color: "#aebac1" }}
          onClick={(e) => setMenuAnchor(e.currentTarget)}
        >
          <MoreVertIcon />
        </IconButton>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Status section */}
        <Box sx={{ pt: 1 }}>
          {/* My status */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              px: 2,
              py: 1.2,
              cursor: "pointer",
              "&:active": { bgcolor: "rgba(255,255,255,0.05)" },
            }}
            onClick={() => navigate("StatusComposerScreen")}
          >
            <Box sx={{ position: "relative", mr: 2, flexShrink: 0 }}>
              <Avatar src={MY_STATUS.avatar} sx={{ width: 54, height: 54 }} />
              <Box
                sx={{
                  position: "absolute",
                  bottom: -2,
                  right: -2,
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  bgcolor: "#25D366",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid #111b21",
                }}
              >
                <AddIcon sx={{ color: "#fff", fontSize: 14 }} />
              </Box>
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ color: "#e9edef", fontSize: 16, fontWeight: 600 }}>
                My status
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>
                Tap to add status update
              </Typography>
            </Box>
            <IconButton
              size="small"
              sx={{ color: "#aebac1" }}
              onClick={(e) => { e.stopPropagation(); setAddMenuAnchor(e.currentTarget); }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Box>

          <Divider sx={{ bgcolor: "rgba(255,255,255,0.06)", ml: 2 }} />

          {/* Recent updates section */}
          <Box sx={{ px: 2, pt: 2, pb: 1 }}>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>
              Recent updates
            </Typography>
          </Box>
          {RECENT_UPDATES.map((contact) => (
            <StatusRingItem
              key={contact.id}
              contact={contact}
              onTap={() => navigate("StatusViewerScreen")}
            />
          ))}

          <Divider sx={{ bgcolor: "rgba(255,255,255,0.06)", ml: 2, my: 1 }} />

          {/* Viewed updates section */}
          <Box sx={{ px: 2, pt: 1, pb: 1 }}>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>
              Viewed
            </Typography>
          </Box>
          {VIEWED_UPDATES.map((contact) => (
            <StatusRingItem
              key={contact.id}
              contact={contact}
              onTap={() => navigate("StatusViewerScreen")}
            />
          ))}

          <Divider sx={{ bgcolor: "rgba(255,255,255,0.06)", ml: 2, my: 1 }} />

          {/* Channels section */}
          <Box sx={{ px: 2, pt: 1, pb: 1, display: "flex", alignItems: "center" }}>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, flex: 1 }}>
              Channels
            </Typography>
            <Typography
              sx={{ color: "#25D366", fontSize: 13, cursor: "pointer" }}
              onClick={() => navigate("ChannelsListScreen")}
            >
              Find channels
            </Typography>
          </Box>
          {CHANNELS.map((channel) => (
            <Box
              key={channel.id}
              sx={{
                display: "flex",
                alignItems: "center",
                px: 2,
                py: 1.2,
                cursor: "pointer",
                "&:active": { bgcolor: "rgba(255,255,255,0.05)" },
              }}
              onClick={() => navigate("ChannelInfoScreen")}
            >
              <Avatar src={channel.avatar} sx={{ width: 50, height: 50, mr: 2 }} />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.3 }}>
                  <Typography sx={{ color: "#e9edef", fontSize: 16, fontWeight: 500 }} noWrap>
                    {channel.name}
                  </Typography>
                  <Box
                    sx={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      bgcolor: "#25D366",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Typography sx={{ color: "#fff", fontSize: 9, fontWeight: 700 }}>✓</Typography>
                  </Box>
                </Box>
                <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }} noWrap>
                  {channel.preview}
                </Typography>
              </Box>
              <Box sx={{ textAlign: "right", ml: 1 }}>
                <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>
                  {channel.time}
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>
                  {channel.followers} followers
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
        {/* Bottom padding for nav */}
        <Box sx={{ height: 80 }} />
      </Box>

      {/* FAB */}
      <Fab
        sx={{
          position: "fixed",
          bottom: 80,
          right: 20,
          bgcolor: "#25D366",
          color: "#fff",
          "&:hover": { bgcolor: "#128C7E" },
          zIndex: 10,
        }}
        onClick={() => navigate("StatusComposerScreen")}
      >
        <EditIcon />
      </Fab>

      {/* Bottom Nav */}
      <BottomNavigation
        value={1}
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: "#1f2c34",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          height: 64,
          zIndex: 10,
        }}
      >
        <BottomNavigationAction
          label="Chats"
          icon={<ChatIcon />}
          onClick={() => navigate("HomeScreen")}
          sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#25D366" } }}
        />
        <BottomNavigationAction
          label="Updates"
          icon={<NotificationsIcon />}
          onClick={() => navigate("StatusFeedScreen")}
          sx={{ color: "#25D366", "&.Mui-selected": { color: "#25D366" } }}
        />
        <BottomNavigationAction
          label="Communities"
          icon={<GroupsIcon />}
          onClick={() => navigate("CommunitiesScreen")}
          sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#25D366" } }}
        />
        <BottomNavigationAction
          label="Calls"
          icon={<CallIcon />}
          onClick={() => navigate("CallsScreen")}
          sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#25D366" } }}
        />
      </BottomNavigation>

      {/* Overflow menu */}
      <Menu
        open={Boolean(menuAnchor)}
        anchorEl={menuAnchor}
        onClose={() => setMenuAnchor(null)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#e9edef", minWidth: 200 } }}
      >
        <MenuItem onClick={() => { setMenuAnchor(null); navigate("PrivacySettingsScreen"); }}>
          Status privacy
        </MenuItem>
        <MenuItem onClick={() => { setMenuAnchor(null); navigate("SettingsScreen"); }}>
          Settings
        </MenuItem>
      </Menu>

      {/* Add status menu */}
      <Menu
        open={Boolean(addMenuAnchor)}
        anchorEl={addMenuAnchor}
        onClose={() => setAddMenuAnchor(null)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#e9edef", minWidth: 180 } }}
      >
        <MenuItem onClick={() => { setAddMenuAnchor(null); navigate("StatusComposerScreen"); }}>
          <CameraAltIcon sx={{ mr: 1.5, fontSize: 20 }} /> Camera
        </MenuItem>
        <MenuItem onClick={() => { setAddMenuAnchor(null); navigate("StatusComposerScreen"); }}>
          <PencilIcon sx={{ mr: 1.5, fontSize: 20 }} /> Text
        </MenuItem>
        <MenuItem onClick={() => { setAddMenuAnchor(null); navigate("MediaPickerScreen"); }}>
          <AddIcon sx={{ mr: 1.5, fontSize: 20 }} /> Gallery
        </MenuItem>
      </Menu>
    </Box>
  );
}