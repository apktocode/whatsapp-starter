import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Badge from "@mui/material/Badge";
import Divider from "@mui/material/Divider";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import InputBase from "@mui/material/InputBase";
import Paper from "@mui/material/Paper";
import Snackbar from "@mui/material/Snackbar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import CampaignIcon from "@mui/icons-material/Campaign";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { alpha } from "@mui/material/styles";

const COMMUNITY = {
  name: "Jefferson High School PTA",
  memberCount: "312 members",
  photo: "https://picsum.photos/seed/pta/200/200",
};

const GROUPS = [
  {
    id: "g1",
    name: "Class of 2025",
    photo: "https://picsum.photos/seed/class2025/100/100",
    lastMessage: "Ana: Don't forget the bake sale on Friday!",
    time: "2:15 PM",
    unread: 3,
    memberCount: "45 members",
  },
  {
    id: "g2",
    name: "Event Planning",
    photo: "https://picsum.photos/seed/eventplan/100/100",
    lastMessage: "Carlos: The venue is confirmed for Saturday",
    time: "11:42 AM",
    unread: 0,
    memberCount: "12 members",
  },
  {
    id: "g3",
    name: "Parent Volunteers",
    photo: "https://picsum.photos/seed/volunteers/100/100",
    lastMessage: "Maria: We need 5 more volunteers this week",
    time: "Yesterday",
    unread: 7,
    memberCount: "28 members",
  },
  {
    id: "g4",
    name: "Teachers' Corner",
    photo: "https://picsum.photos/seed/teachers/100/100",
    lastMessage: "Mr. Johnson: Grades are posted on the portal",
    time: "Monday",
    unread: 0,
    memberCount: "18 members",
  },
  {
    id: "g5",
    name: "Fundraising Committee",
    photo: "https://picsum.photos/seed/fundraise/100/100",
    lastMessage: "Lisa: We raised $2,400 last weekend!",
    time: "Sunday",
    unread: 1,
    memberCount: "9 members",
  },
];

const CAG_MEMBERS = [
  { id: "1", name: "Maria Santos", role: "Admin", photo: "https://picsum.photos/seed/maria/100/100" },
  { id: "2", name: "Carlos Rivera", role: "", photo: "https://picsum.photos/seed/carlos/100/100" },
  { id: "3", name: "Ana Lima", role: "Admin", photo: "https://picsum.photos/seed/ana/100/100" },
  { id: "4", name: "You", role: "", photo: "https://picsum.photos/seed/you/100/100" },
];

export default function CommunityHomeScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [tab, setTab] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const filteredGroups = GROUPS.filter((g) =>
    g.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "background.default" }}>
      {/* App Bar */}
      <Box
        sx={{
          bgcolor: "#1F2C34",
          pt: "env(safe-area-inset-top)",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        {searchOpen ? (
          <Box sx={{ display: "flex", alignItems: "center", px: 1, py: 0.5, minHeight: 56 }}>
            <IconButton onClick={() => { setSearchOpen(false); setSearchQuery(""); }} sx={{ color: "text.primary" }}>
              <ArrowBackIcon />
            </IconButton>
            <InputBase
              autoFocus
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ flex: 1, color: "text.primary", fontSize: 16, ml: 1 }}
            />
          </Box>
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", px: 1, py: 0.5, minHeight: 56, gap: 1 }}>
            <IconButton onClick={() => navigate("CommunitiesScreen")} sx={{ color: "text.primary" }}>
              <ArrowBackIcon />
            </IconButton>
            <Avatar
              src={COMMUNITY.photo}
              sx={{ width: 40, height: 40, cursor: "pointer" }}
              onClick={() => navigate("CommunitiesScreen")}
            />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700, lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
              >
                {COMMUNITY.name}
              </Typography>
              <Typography variant="caption" sx={{ color: alpha("#fff", 0.7) }}>
                {COMMUNITY.memberCount}
              </Typography>
            </Box>
            <IconButton onClick={() => setSearchOpen(true)} sx={{ color: "text.primary" }}>
              <SearchIcon />
            </IconButton>
            <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ color: "text.primary" }}>
              <MoreVertIcon />
            </IconButton>
          </Box>
        )}

        {/* Tab Bar */}
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          textColor="inherit"
          TabIndicatorProps={{ style: { backgroundColor: "#00A884" } }}
          sx={{ "& .MuiTab-root": { color: alpha("#fff", 0.7), minHeight: 48, fontSize: 13, fontWeight: 600 }, "& .Mui-selected": { color: "#fff" } }}
        >
          <Tab label="Groups" />
          <Tab label="Announcement Group" />
        </Tabs>
      </Box>

      {/* Menu */}
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#fff" } }}>
        <MenuItem onClick={() => { setMenuAnchor(null); navigate("GroupInfoScreen"); }} sx={{ fontSize: 14 }}>
          Community settings
        </MenuItem>
        <MenuItem onClick={() => setMenuAnchor(null)} sx={{ fontSize: 14 }}>
          Share
        </MenuItem>
        <MenuItem onClick={() => { setMenuAnchor(null); setSearchOpen(true); }} sx={{ fontSize: 14 }}>
          Search
        </MenuItem>
      </Menu>

      {/* Content */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {tab === 0 ? (
          <List disablePadding>
            {filteredGroups.map((group, index) => (
              <React.Fragment key={group.id}>
                <ListItem
                  onClick={() => navigate("ConversationScreen")}
                  sx={{ px: 2, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, display: "flex", gap: 2, alignItems: "center" }}
                >
                  <Avatar src={group.photo} sx={{ width: 50, height: 50, flexShrink: 0 }} />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", mb: 0.3 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "65%" }}>
                        {group.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: group.unread > 0 ? "#00A884" : alpha("#fff", 0.5), flexShrink: 0 }}>
                        {group.time}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Typography variant="body2" sx={{ color: alpha("#fff", 0.6), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "85%" }}>
                        {group.lastMessage}
                      </Typography>
                      {group.unread > 0 && (
                        <Box sx={{ bgcolor: "#00A884", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <Typography variant="caption" sx={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>
                            {group.unread}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </ListItem>
                {index < filteredGroups.length - 1 && <Divider sx={{ ml: 9, borderColor: alpha("#fff", 0.08) }} />}
              </React.Fragment>
            ))}

            <Divider sx={{ borderColor: alpha("#fff", 0.08), mt: 1 }} />

            {/* Action Tiles */}
            <ListItem
              onClick={() => navigate("CreateGroupScreen")}
              sx={{ px: 2, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
            >
              <Box sx={{ width: 50, height: 50, borderRadius: "50%", bgcolor: alpha("#00A884", 0.15), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <AddIcon sx={{ color: "#00A884" }} />
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "#00A884" }}>
                Create group
              </Typography>
            </ListItem>

            <Divider sx={{ ml: 9, borderColor: alpha("#fff", 0.08) }} />

            <ListItem
              onClick={() => navigate("CreateGroupScreen")}
              sx={{ px: 2, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
            >
              <Box sx={{ width: 50, height: 50, borderRadius: "50%", bgcolor: alpha("#00A884", 0.15), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <GroupAddIcon sx={{ color: "#00A884" }} />
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "#00A884" }}>
                Add existing group
              </Typography>
            </ListItem>

            <Divider sx={{ ml: 9, borderColor: alpha("#fff", 0.08) }} />

            <ListItem
              onClick={() => navigate("ContactsHubScreen")}
              sx={{ px: 2, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
            >
              <Box sx={{ width: 50, height: 50, borderRadius: "50%", bgcolor: alpha("#00A884", 0.15), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <PersonAddIcon sx={{ color: "#00A884" }} />
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "#00A884" }}>
                Invite members
              </Typography>
            </ListItem>
          </List>
        ) : (
          /* Announcement Group Tab */
          <Box>
            <Box sx={{ p: 3, display: "flex", flexDirection: "column", alignItems: "center", gap: 1.5 }}>
              <Avatar src={COMMUNITY.photo} sx={{ width: 80, height: 80 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, textAlign: "center" }}>
                {COMMUNITY.name} — Announcements
              </Typography>
              <Box sx={{ bgcolor: alpha("#00A884", 0.1), borderRadius: 2, px: 2, py: 1, display: "flex", alignItems: "center", gap: 1 }}>
                <CampaignIcon sx={{ color: "#00A884", fontSize: 18 }} />
                <Typography variant="body2" sx={{ color: alpha("#fff", 0.8) }}>
                  Only admins can send messages here
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: alpha("#fff", 0.6), textAlign: "center" }}>
                This is the official announcement channel for Jefferson High School PTA. Important updates and community-wide messages are shared here.
              </Typography>
            </Box>

            <Divider sx={{ borderColor: alpha("#fff", 0.08) }} />

            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography variant="caption" sx={{ color: alpha("#fff", 0.5), fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>
                {CAG_MEMBERS.length} admins
              </Typography>
            </Box>

            <List disablePadding>
              {CAG_MEMBERS.map((member) => (
                <ListItem
                  key={member.id}
                  onClick={() => navigate("ContactDetailScreen")}
                  sx={{ px: 2, py: 1, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
                >
                  <Avatar src={member.photo} sx={{ width: 46, height: 46 }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {member.name}
                    </Typography>
                    {member.role && (
                      <Typography variant="caption" sx={{ color: "#00A884" }}>
                        {member.role}
                      </Typography>
                    )}
                  </Box>
                </ListItem>
              ))}
            </List>
          </Box>
        )}
      </Box>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        message="You are no longer a participant in this group"
      />
    </Box>
  );
}