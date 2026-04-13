import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Fab from "@mui/material/Fab";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Divider from "@mui/material/Divider";
import Dialog from "@mui/material/Dialog";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Chip from "@mui/material/Chip";
import Badge from "@mui/material/Badge";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import SearchIcon from "@mui/icons-material/Search";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import EditIcon from "@mui/icons-material/Edit";
import ChatIcon from "@mui/icons-material/Chat";
import UpdatesIcon from "@mui/icons-material/Notifications";
import GroupsIcon from "@mui/icons-material/Groups";
import CallIcon from "@mui/icons-material/Call";
import ArchiveIcon from "@mui/icons-material/Archive";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import DeleteIcon from "@mui/icons-material/Delete";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { ChatListItem } from "../components/ChatListItem";
import { SearchBar } from "../components/SearchBar";
import { alpha } from "@mui/material/styles";

const CHATS = [
  {
    id: "1",
    name: "Maria Garcia",
    preview: "Are you coming tonight? 🎉",
    time: "10:42 AM",
    unreadCount: 3,
    avatarUrl: "https://picsum.photos/seed/maria/50/50",
    pinned: true,
  },
  {
    id: "2",
    name: "David Kim",
    preview: "📷 Photo",
    time: "Yesterday",
    avatarUrl: "https://picsum.photos/seed/david/50/50",
  },
  {
    id: "3",
    name: "Family Group",
    preview: "Mom: Don't forget dinner Sunday",
    time: "Monday",
    unreadCount: 7,
    avatarUrl: "https://picsum.photos/seed/family/50/50",
  },
  {
    id: "4",
    name: "Work - Product Team",
    preview: "Here are the notes from...",
    time: "Tue",
    avatarUrl: "https://picsum.photos/seed/work/50/50",
    draft: true,
    muted: true,
  },
  {
    id: "5",
    name: "Priya Sharma",
    preview: "✓✓ Sounds good!",
    time: "Mon",
    avatarUrl: "https://picsum.photos/seed/priya/50/50",
  },
  {
    id: "6",
    name: "Alex Johnson",
    preview: "Let me know when you arrive",
    time: "Sun",
    avatarUrl: "https://picsum.photos/seed/alex/50/50",
    unreadCount: 1,
  },
  {
    id: "7",
    name: "Book Club 📚",
    preview: "Next meeting is Thursday",
    time: "Sat",
    avatarUrl: "https://picsum.photos/seed/bookclub/50/50",
  },
  {
    id: "8",
    name: "Meta AI",
    preview: "How can I help you today?",
    time: "Sat",
    avatarUrl: "https://picsum.photos/seed/metaai/50/50",
  },
];

const FILTERS = ["All", "Unread", "Favorites", "Groups"];

export default function HomeScreen({ navigate }: { navigate: (s: string) => void }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchMode, setSearchMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [muteDialogOpen, setMuteDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedMuteDuration, setSelectedMuteDuration] = useState("1 week");
  const [bottomTab, setBottomTab] = useState(0);

  const filteredChats = CHATS.filter((c) => {
    if (activeFilter === "Unread") return (c.unreadCount ?? 0) > 0;
    if (activeFilter === "Groups") return c.name.includes("Group") || c.name.includes("Team") || c.name.includes("Club");
    return true;
  }).filter((c) => {
    if (!searchQuery) return true;
    return c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.preview.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleLongPress = (id: string) => {
    setSelectionMode(true);
    setSelectedIds([id]);
  };

  const exitSelection = () => {
    setSelectionMode(false);
    setSelectedIds([]);
  };

  const handleBottomTab = (idx: number) => {
    setBottomTab(idx);
    if (idx === 1) navigate("StatusFeedScreen");
    if (idx === 2) navigate("CommunitiesScreen");
    if (idx === 3) navigate("CallsScreen");
  };

  const totalUnread = CHATS.reduce((s, c) => s + (c.unreadCount ?? 0), 0);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      {/* Top App Bar */}
      {!selectionMode ? (
        <AppBar position="static" sx={{ bgcolor: "#1F2C34", boxShadow: "none", flexShrink: 0 }}>
          <Toolbar sx={{ minHeight: 56, px: 2, gap: 1 }}>
            {searchMode ? (
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onBack={() => { setSearchMode(false); setSearchQuery(""); }}
                placeholder="Search..."
              />
            ) : (
              <>
                <Typography
                  variant="h6"
                  sx={{ flex: 1, color: "#00A884", fontWeight: 700, fontSize: 20 }}
                >
                  WhatsApp
                </Typography>
                <IconButton onClick={() => navigate("MetaAIThreadsScreen")} sx={{ color: "#8696A0" }}>
                  <CameraAltIcon />
                </IconButton>
                <IconButton onClick={() => setSearchMode(true)} sx={{ color: "#8696A0" }}>
                  <SearchIcon />
                </IconButton>
                <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ color: "#8696A0" }}>
                  <MoreVertIcon />
                </IconButton>
              </>
            )}
          </Toolbar>
        </AppBar>
      ) : (
        <AppBar position="static" sx={{ bgcolor: "#2A3942", boxShadow: "none", flexShrink: 0 }}>
          <Toolbar sx={{ minHeight: 56, px: 1, gap: 1 }}>
            <IconButton onClick={exitSelection} sx={{ color: "#E9EDEF" }}>
              <RadioButtonUncheckedIcon />
            </IconButton>
            <Typography sx={{ flex: 1, color: "#E9EDEF", fontWeight: 600, fontSize: 18 }}>
              {selectedIds.length} selected
            </Typography>
            <IconButton sx={{ color: "#E9EDEF" }} onClick={() => navigate("HomeScreen")}>
              <ArchiveIcon />
            </IconButton>
            <IconButton sx={{ color: "#E9EDEF" }} onClick={() => setMuteDialogOpen(true)}>
              <VolumeOffIcon />
            </IconButton>
            <IconButton sx={{ color: "#E9EDEF" }} onClick={() => setDeleteDialogOpen(true)}>
              <DeleteIcon />
            </IconButton>
            <IconButton sx={{ color: "#E9EDEF" }} onClick={(e) => setMenuAnchor(e.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
      )}

      {/* Filter chips */}
      {!searchMode && !selectionMode && (
        <Box
          sx={{
            display: "flex",
            gap: 1,
            px: 2,
            py: 1,
            overflowX: "auto",
            bgcolor: "#111B21",
            flexShrink: 0,
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {FILTERS.map((f) => (
            <Chip
              key={f}
              label={f}
              onClick={() => setActiveFilter(f)}
              sx={{
                bgcolor: activeFilter === f ? "#00A884" : "#2A3942",
                color: activeFilter === f ? "#fff" : "#8696A0",
                fontWeight: activeFilter === f ? 700 : 400,
                border: "none",
                height: 32,
                flexShrink: 0,
                "&:hover": { bgcolor: activeFilter === f ? "#00A884" : "#374a56" },
              }}
            />
          ))}
        </Box>
      )}

      {/* Archived row */}
      {!searchMode && !selectionMode && activeFilter === "All" && (
        <Box
          onClick={() => navigate("HomeScreen")}
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 1.5,
            gap: 2,
            cursor: "pointer",
            bgcolor: "#111B21",
            flexShrink: 0,
            "&:active": { bgcolor: alpha("#fff", 0.05) },
          }}
        >
          <ArchiveIcon sx={{ color: "#00A884" }} />
          <Typography sx={{ color: "#00A884", fontSize: 16, fontWeight: 500 }}>
            Archived
          </Typography>
          <Box sx={{ flex: 1 }} />
          <Typography sx={{ color: "#8696A0", fontSize: 12 }}>2</Typography>
        </Box>
      )}

      {/* Chat list */}
      <Box sx={{ flex: 1, overflowY: "auto", "&::-webkit-scrollbar": { display: "none" } }}>
        {filteredChats.length === 0 ? (
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", py: 8 }}>
            <Typography sx={{ color: "#8696A0", fontSize: 15 }}>
              {activeFilter === "Unread"
                ? "No unread chats"
                : activeFilter === "Favorites"
                ? "No favorite chats"
                : activeFilter === "Groups"
                ? "No groups"
                : "No chats found"}
            </Typography>
          </Box>
        ) : (
          filteredChats.map((chat) => (
            <ChatListItem
              key={chat.id}
              name={chat.name}
              preview={chat.preview}
              time={chat.time}
              unreadCount={chat.unreadCount}
              avatarUrl={chat.avatarUrl}
              muted={chat.muted}
              pinned={chat.pinned}
              draft={chat.draft}
              selected={selectedIds.includes(chat.id)}
              selectionMode={selectionMode}
              onClick={() => {
                if (selectionMode) {
                  toggleSelection(chat.id);
                } else if (chat.name === "Meta AI") {
                  navigate("MetaAIThreadsScreen");
                } else {
                  navigate("ConversationScreen");
                }
              }}
              onLongPress={() => handleLongPress(chat.id)}
            />
          ))
        )}
        <Box sx={{ height: 80 }} />
      </Box>

      {/* FAB */}
      {!selectionMode && (
        <Fab
          onClick={() => navigate("ContactsHubScreen")}
          sx={{
            position: "absolute",
            bottom: 72,
            right: 16,
            bgcolor: "#00A884",
            color: "#fff",
            "&:hover": { bgcolor: "#008f72" },
            zIndex: 10,
          }}
        >
          <EditIcon />
        </Fab>
      )}

      {/* Bottom Nav */}
      <BottomNavigation
        value={bottomTab}
        onChange={(_, v) => handleBottomTab(v)}
        sx={{
          bgcolor: "#1F2C34",
          borderTop: "1px solid #2A3942",
          flexShrink: 0,
          position: "relative",
          zIndex: 10,
        }}
      >
        <BottomNavigationAction
          label="Chats"
          icon={
            <Badge badgeContent={totalUnread || undefined} color="error">
              <ChatIcon />
            </Badge>
          }
          sx={{ color: "#8696A0", "&.Mui-selected": { color: "#00A884" } }}
        />
        <BottomNavigationAction
          label="Updates"
          icon={<UpdatesIcon />}
          sx={{ color: "#8696A0", "&.Mui-selected": { color: "#00A884" } }}
        />
        <BottomNavigationAction
          label="Communities"
          icon={<GroupsIcon />}
          sx={{ color: "#8696A0", "&.Mui-selected": { color: "#00A884" } }}
        />
        <BottomNavigationAction
          label="Calls"
          icon={<CallIcon />}
          sx={{ color: "#8696A0", "&.Mui-selected": { color: "#00A884" } }}
        />
      </BottomNavigation>

      {/* Overflow Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#E9EDEF" } }}
      >
        {selectionMode ? [
          <MenuItem key="pin" onClick={() => setMenuAnchor(null)} sx={{ color: "#E9EDEF" }}>Pin</MenuItem>,
          <MenuItem key="read" onClick={() => setMenuAnchor(null)} sx={{ color: "#E9EDEF" }}>Mark as read</MenuItem>,
        ] : [
          <MenuItem key="newgroup" onClick={() => { setMenuAnchor(null); navigate("CreateGroupScreen"); }} sx={{ color: "#E9EDEF" }}>New group</MenuItem>,
          <MenuItem key="newbroadcast" onClick={() => setMenuAnchor(null)} sx={{ color: "#E9EDEF" }}>New broadcast</MenuItem>,
          <MenuItem key="linked" onClick={() => { setMenuAnchor(null); navigate("LinkedDevicesScreen"); }} sx={{ color: "#E9EDEF" }}>Linked devices</MenuItem>,
          <MenuItem key="starred" onClick={() => setMenuAnchor(null)} sx={{ color: "#E9EDEF" }}>Starred messages</MenuItem>,
          <MenuItem key="settings" onClick={() => { setMenuAnchor(null); navigate("SettingsScreen"); }} sx={{ color: "#E9EDEF" }}>Settings</MenuItem>,
        ]}
      </Menu>

      {/* Mute Dialog */}
      <Dialog
        open={muteDialogOpen}
        onClose={() => setMuteDialogOpen(false)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#E9EDEF", borderRadius: 2, minWidth: 280 } }}
      >
        <Box sx={{ p: 3 }}>
          <Typography sx={{ fontWeight: 700, fontSize: 18, mb: 2 }}>Mute notifications</Typography>
          {["8 hours", "1 week", "Always"].map((d) => (
            <Box
              key={d}
              onClick={() => setSelectedMuteDuration(d)}
              sx={{ display: "flex", alignItems: "center", gap: 2, py: 1.5, cursor: "pointer" }}
            >
              <Box
                sx={{
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  border: `2px solid ${selectedMuteDuration === d ? "#00A884" : "#8696A0"}`,
                  bgcolor: selectedMuteDuration === d ? "#00A884" : "transparent",
                  flexShrink: 0,
                }}
              />
              <Typography sx={{ color: "#E9EDEF", fontSize: 16 }}>{d}</Typography>
            </Box>
          ))}
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 2 }}>
            <Typography
              onClick={() => setMuteDialogOpen(false)}
              sx={{ color: "#00A884", cursor: "pointer", fontWeight: 600, px: 1, py: 0.5 }}
            >
              CANCEL
            </Typography>
            <Typography
              onClick={() => { setMuteDialogOpen(false); exitSelection(); }}
              sx={{ color: "#00A884", cursor: "pointer", fontWeight: 600, px: 1, py: 0.5 }}
            >
              MUTE
            </Typography>
          </Box>
        </Box>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#E9EDEF", borderRadius: 2, minWidth: 280 } }}
      >
        <Box sx={{ p: 3 }}>
          <Typography sx={{ fontWeight: 700, fontSize: 18, mb: 1 }}>
            Delete {selectedIds.length} chat{selectedIds.length !== 1 ? "s" : ""}?
          </Typography>
          <Typography sx={{ color: "#8696A0", fontSize: 14, mb: 3 }}>
            This cannot be undone.
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
            <Typography
              onClick={() => setDeleteDialogOpen(false)}
              sx={{ color: "#00A884", cursor: "pointer", fontWeight: 600, px: 1, py: 0.5 }}
            >
              CANCEL
            </Typography>
            <Typography
              onClick={() => { setDeleteDialogOpen(false); exitSelection(); }}
              sx={{ color: "#EB5545", cursor: "pointer", fontWeight: 600, px: 1, py: 0.5 }}
            >
              DELETE
            </Typography>
          </Box>
        </Box>
      </Dialog>
    </Box>
  );
}