import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import Switch from "@mui/material/Switch";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import InputBase from "@mui/material/InputBase";
import Paper from "@mui/material/Paper";
import Snackbar from "@mui/material/Snackbar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import LockIcon from "@mui/icons-material/Lock";
import TimerIcon from "@mui/icons-material/Timer";
import NotificationsOffIcon from "@mui/icons-material/NotificationsOff";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import FlagIcon from "@mui/icons-material/Flag";
import LinkIcon from "@mui/icons-material/Link";
import GroupsIcon from "@mui/icons-material/Groups";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import { alpha } from "@mui/material/styles";

const GROUP = {
  name: "Class of 2025 🎓",
  description: "Coordination for graduation events, field trips, and school announcements.",
  createdBy: "Maria Santos",
  createdDate: "15/08/2023",
  memberCount: 12,
  photo: "https://picsum.photos/seed/class2025/400/400",
  community: "Jefferson High School PTA",
  mute: "Muted until 8:00 AM",
  disappearing: "7 days",
};

const PARTICIPANTS = [
  { id: "1", name: "Maria Santos", phone: "", isAdmin: true, isYou: false, photo: "https://picsum.photos/seed/maria/100/100" },
  { id: "2", name: "Carlos Rivera", phone: "+55 11 98765-4321", isAdmin: false, isYou: false, photo: "https://picsum.photos/seed/carlos/100/100" },
  { id: "3", name: "Ana Lima", phone: "", isAdmin: true, isYou: false, photo: "https://picsum.photos/seed/ana/100/100" },
  { id: "4", name: "+1 (415) 555-0182", phone: "+1 (415) 555-0182", isAdmin: false, isYou: false, photo: "https://picsum.photos/seed/unknown/100/100" },
  { id: "5", name: "You", phone: "", isAdmin: false, isYou: true, photo: "https://picsum.photos/seed/you/100/100" },
  { id: "6", name: "Lucas Pereira", phone: "+55 21 99876-5432", isAdmin: false, isYou: false, photo: "https://picsum.photos/seed/lucas/100/100" },
  { id: "7", name: "Sofia Mendes", phone: "", isAdmin: false, isYou: false, photo: "https://picsum.photos/seed/sofia/100/100" },
];

export default function GroupInfoScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [muteEnabled, setMuteEnabled] = useState(true);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [participantMenu, setParticipantMenu] = useState<{ anchor: HTMLElement; participant: typeof PARTICIPANTS[0] } | null>(null);
  const [exitDialog, setExitDialog] = useState(false);
  const [removeDialog, setRemoveDialog] = useState<typeof PARTICIPANTS[0] | null>(null);
  const [editNameDialog, setEditNameDialog] = useState(false);
  const [editDescDialog, setEditDescDialog] = useState(false);
  const [groupName, setGroupName] = useState(GROUP.name);
  const [description, setDescription] = useState(GROUP.description);
  const [editNameValue, setEditNameValue] = useState(GROUP.name);
  const [editDescValue, setEditDescValue] = useState(GROUP.description);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [snackbarMsg, setSnackbarMsg] = useState("");
  const [showAll, setShowAll] = useState(false);

  const isAdmin = true;
  const displayedParticipants = showAll ? PARTICIPANTS : PARTICIPANTS.slice(0, 5);
  const filteredParticipants = PARTICIPANTS.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLongPressParticipant = (e: React.MouseEvent<HTMLElement>, p: typeof PARTICIPANTS[0]) => {
    setParticipantMenu({ anchor: e.currentTarget, participant: p });
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "background.default" }}>
      {/* Search overlay */}
      {searchOpen && (
        <Box sx={{ position: "fixed", inset: 0, zIndex: 200, bgcolor: "background.default", display: "flex", flexDirection: "column" }}>
          <Box sx={{ display: "flex", alignItems: "center", px: 1, py: 0.5, minHeight: 56, bgcolor: "#1F2C34", pt: "env(safe-area-inset-top)" }}>
            <IconButton onClick={() => { setSearchOpen(false); setSearchQuery(""); }} sx={{ color: "text.primary" }}>
              <ArrowBackIcon />
            </IconButton>
            <InputBase
              autoFocus
              placeholder="Search participants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ flex: 1, color: "text.primary", fontSize: 16, ml: 1 }}
            />
            {searchQuery && (
              <IconButton onClick={() => setSearchQuery("")} sx={{ color: "text.primary" }}>
                <CloseIcon />
              </IconButton>
            )}
          </Box>
          <Box sx={{ flex: 1, overflowY: "auto" }}>
            {filteredParticipants.length === 0 ? (
              <Box sx={{ p: 4, textAlign: "center" }}>
                <Typography variant="body2" sx={{ color: alpha("#fff", 0.5) }}>
                  No results for "{searchQuery}"
                </Typography>
              </Box>
            ) : (
              <List disablePadding>
                {filteredParticipants.map((p) => (
                  <ListItem
                    key={p.id}
                    onClick={() => navigate("ContactDetailScreen")}
                    sx={{ px: 2, py: 1, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
                  >
                    <Avatar src={p.photo} sx={{ width: 46, height: 46 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {p.name} {p.isYou && <Typography component="span" variant="caption" sx={{ color: alpha("#fff", 0.5) }}>(You)</Typography>}
                      </Typography>
                      {p.phone && <Typography variant="caption" sx={{ color: alpha("#fff", 0.5) }}>{p.phone}</Typography>}
                    </Box>
                    {p.isAdmin && (
                      <Chip label="Admin" size="small" sx={{ bgcolor: alpha("#00A884", 0.2), color: "#00A884", height: 22, fontSize: 11 }} />
                    )}
                  </ListItem>
                ))}
              </List>
            )}
          </Box>
        </Box>
      )}

      {/* App Bar */}
      <Box sx={{ bgcolor: "#1F2C34", pt: "env(safe-area-inset-top)", position: "sticky", top: 0, zIndex: 100 }}>
        <Box sx={{ display: "flex", alignItems: "center", px: 1, py: 0.5, minHeight: 56 }}>
          <IconButton onClick={() => navigate("CommunityHomeScreen")} sx={{ color: "text.primary" }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, flex: 1, ml: 1 }}>
            Group info
          </Typography>
          <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ color: "text.primary" }}>
            <MoreVertIcon />
          </IconButton>
        </Box>
      </Box>

      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#fff" } }}>
        <MenuItem onClick={() => { setMenuAnchor(null); navigate("ContactsHubScreen"); }} sx={{ fontSize: 14 }}>
          Add participants
        </MenuItem>
        <MenuItem onClick={() => { setMenuAnchor(null); setExitDialog(true); }} sx={{ fontSize: 14 }}>
          Exit group
        </MenuItem>
        <MenuItem onClick={() => setMenuAnchor(null)} sx={{ fontSize: 14 }}>
          Report
        </MenuItem>
      </Menu>

      {/* Scrollable content */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Profile header */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", pt: 3, pb: 2, px: 2, gap: 1 }}>
          <Avatar
            src={GROUP.photo}
            sx={{ width: 96, height: 96, cursor: "pointer", border: "3px solid #00A884" }}
            onClick={() => navigate("MediaGalleryScreen")}
          />
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, textAlign: "center" }}>
              {groupName}
            </Typography>
            {isAdmin && (
              <IconButton size="small" onClick={() => { setEditNameValue(groupName); setEditNameDialog(true); }} sx={{ color: "#00A884" }}>
                <EditIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
          <Typography variant="body2" sx={{ color: alpha("#fff", 0.6) }}>
            Group · {GROUP.memberCount} members
          </Typography>
          <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), textAlign: "center" }}>
            Created by {GROUP.createdBy}, {GROUP.createdDate}
          </Typography>
        </Box>

        <Divider sx={{ borderColor: alpha("#fff", 0.08) }} />

        {/* Description */}
        <Box
          sx={{ px: 3, py: 2, cursor: isAdmin ? "pointer" : "default" }}
          onClick={() => isAdmin && (setEditDescValue(description), setEditDescDialog(true))}
        >
          {description ? (
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <Box sx={{ flex: 1 }}>
                <Typography variant="caption" sx={{ color: alpha("#fff", 0.5), display: "block", mb: 0.5 }}>
                  Description
                </Typography>
                <Typography variant="body2" sx={{ color: alpha("#fff", 0.9), lineHeight: 1.5 }}>
                  {description}
                </Typography>
              </Box>
              {isAdmin && <EditIcon sx={{ color: alpha("#fff", 0.4), fontSize: 18, mt: 0.5 }} />}
            </Box>
          ) : (
            <Typography variant="body2" sx={{ color: "#00A884" }}>
              Add group description
            </Typography>
          )}
        </Box>

        <Divider sx={{ borderColor: alpha("#fff", 0.08) }} />

        {/* Community link */}
        <ListItem
          onClick={() => navigate("CommunityHomeScreen")}
          sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
        >
          <GroupsIcon sx={{ color: "#00A884", fontSize: 22 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.5), display: "block" }}>
              Community
            </Typography>
            <Typography variant="body2">{GROUP.community}</Typography>
          </Box>
          <ChevronRightIcon sx={{ color: alpha("#fff", 0.4) }} />
        </ListItem>

        <Divider sx={{ borderColor: alpha("#fff", 0.08) }} />

        {/* Media, links and docs */}
        <ListItem
          onClick={() => navigate("MediaGalleryScreen")}
          sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
        >
          <PhotoLibraryIcon sx={{ color: alpha("#fff", 0.6), fontSize: 22 }} />
          <Typography variant="body2" sx={{ flex: 1 }}>Media, links and docs</Typography>
          <ChevronRightIcon sx={{ color: alpha("#fff", 0.4) }} />
        </ListItem>

        <Divider sx={{ borderColor: alpha("#fff", 0.08) }} />

        {/* Mute notifications */}
        <ListItem sx={{ px: 3, py: 1.5, gap: 2 }}>
          <NotificationsOffIcon sx={{ color: alpha("#fff", 0.6), fontSize: 22 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2">Mute notifications</Typography>
            {muteEnabled && (
              <Typography variant="caption" sx={{ color: alpha("#fff", 0.5) }}>
                {GROUP.mute}
              </Typography>
            )}
          </Box>
          <Switch
            checked={muteEnabled}
            onChange={(e) => setMuteEnabled(e.target.checked)}
            sx={{ "& .MuiSwitch-thumb": { bgcolor: muteEnabled ? "#00A884" : undefined } }}
          />
        </ListItem>

        <Divider sx={{ borderColor: alpha("#fff", 0.08) }} />

        {/* Disappearing messages */}
        <ListItem sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}>
          <TimerIcon sx={{ color: alpha("#fff", 0.6), fontSize: 22 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2">Disappearing messages</Typography>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.5) }}>
              {GROUP.disappearing}
            </Typography>
          </Box>
          <ChevronRightIcon sx={{ color: alpha("#fff", 0.4) }} />
        </ListItem>

        <Divider sx={{ borderColor: alpha("#fff", 0.08) }} />

        {/* Encryption */}
        <ListItem
          onClick={() => navigate("PrivacySettingsScreen")}
          sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
        >
          <LockIcon sx={{ color: alpha("#fff", 0.6), fontSize: 22 }} />
          <Typography variant="body2" sx={{ flex: 1, color: alpha("#fff", 0.8), lineHeight: 1.4 }}>
            Messages are end-to-end encrypted. Tap to verify.
          </Typography>
          <ChevronRightIcon sx={{ color: alpha("#fff", 0.4) }} />
        </ListItem>

        <Divider sx={{ borderColor: alpha("#fff", 0.08), mt: 1 }} />

        {/* Participants section */}
        <Box sx={{ px: 3, py: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: alpha("#fff", 0.7) }}>
            {GROUP.memberCount} participants
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton size="small" onClick={() => setSearchOpen(true)} sx={{ color: "#00A884" }}>
              <SearchIcon />
            </IconButton>
            {isAdmin && (
              <IconButton size="small" onClick={() => navigate("ContactsHubScreen")} sx={{ color: "#00A884" }}>
                <PersonAddIcon />
              </IconButton>
            )}
          </Box>
        </Box>

        {/* Add participants row */}
        {isAdmin && (
          <>
            <ListItem
              onClick={() => navigate("ContactsHubScreen")}
              sx={{ px: 2, py: 1, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
            >
              <Box sx={{ width: 46, height: 46, borderRadius: "50%", bgcolor: alpha("#00A884", 0.15), display: "flex", alignItems: "center", justifyContent: "center" }}>
                <PersonAddIcon sx={{ color: "#00A884" }} />
              </Box>
              <Typography variant="body2" sx={{ color: "#00A884", fontWeight: 600 }}>
                Add participants
              </Typography>
            </ListItem>
            <Divider sx={{ ml: 9, borderColor: alpha("#fff", 0.08) }} />
          </>
        )}

        {/* Invite link row */}
        {isAdmin && (
          <>
            <ListItem
              onClick={() => setSnackbarMsg("Invite link copied!")}
              sx={{ px: 2, py: 1, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
            >
              <Box sx={{ width: 46, height: 46, borderRadius: "50%", bgcolor: alpha("#00A884", 0.15), display: "flex", alignItems: "center", justifyContent: "center" }}>
                <LinkIcon sx={{ color: "#00A884" }} />
              </Box>
              <Typography variant="body2" sx={{ color: "#00A884", fontWeight: 600 }}>
                Invite to group via link
              </Typography>
            </ListItem>
            <Divider sx={{ ml: 9, borderColor: alpha("#fff", 0.08) }} />
          </>
        )}

        <List disablePadding>
          {displayedParticipants.map((p, index) => (
            <React.Fragment key={p.id}>
              <ListItem
                onClick={() => navigate("ContactDetailScreen")}
                onContextMenu={(e) => { e.preventDefault(); handleLongPressParticipant(e, p); }}
                sx={{ px: 2, py: 1, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
              >
                <Avatar src={p.photo} sx={{ width: 46, height: 46 }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {p.name}
                    </Typography>
                    {p.isYou && (
                      <Typography variant="caption" sx={{ color: alpha("#fff", 0.4) }}>
                        You
                      </Typography>
                    )}
                  </Box>
                  {p.phone && <Typography variant="caption" sx={{ color: alpha("#fff", 0.5) }}>{p.phone}</Typography>}
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  {p.isAdmin && (
                    <Chip label="Admin" size="small" sx={{ bgcolor: alpha("#00A884", 0.15), color: "#00A884", height: 22, fontSize: 11 }} />
                  )}
                  <IconButton
                    size="small"
                    onClick={(e) => { e.stopPropagation(); handleLongPressParticipant(e, p); }}
                    sx={{ color: alpha("#fff", 0.3) }}
                  >
                    <MoreVertIcon fontSize="small" />
                  </IconButton>
                </Box>
              </ListItem>
              {index < displayedParticipants.length - 1 && <Divider sx={{ ml: 9, borderColor: alpha("#fff", 0.08) }} />}
            </React.Fragment>
          ))}
        </List>

        {!showAll && PARTICIPANTS.length > 5 && (
          <ListItem
            onClick={() => setShowAll(true)}
            sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) } }}
          >
            <Typography variant="body2" sx={{ color: "#00A884", fontWeight: 600 }}>
              See all {PARTICIPANTS.length} participants
            </Typography>
          </ListItem>
        )}

        <Divider sx={{ borderColor: alpha("#fff", 0.08), mt: 1 }} />

        {/* Exit and Report */}
        <ListItem
          onClick={() => setExitDialog(true)}
          sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
        >
          <ExitToAppIcon sx={{ color: "#EF5350", fontSize: 22 }} />
          <Typography variant="body2" sx={{ color: "#EF5350" }}>Exit group</Typography>
        </ListItem>
        <Divider sx={{ ml: 8, borderColor: alpha("#fff", 0.08) }} />
        <ListItem
          sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.05) }, gap: 2 }}
        >
          <FlagIcon sx={{ color: "#EF5350", fontSize: 22 }} />
          <Typography variant="body2" sx={{ color: "#EF5350" }}>Report group</Typography>
        </ListItem>

        <Box sx={{ height: 24 }} />
      </Box>

      {/* Participant context menu */}
      <Menu
        anchorEl={participantMenu?.anchor}
        open={Boolean(participantMenu)}
        onClose={() => setParticipantMenu(null)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#fff", minWidth: 200 } }}
      >
        <MenuItem onClick={() => { setParticipantMenu(null); navigate("ConversationScreen"); }} sx={{ fontSize: 14 }}>
          Message {participantMenu?.participant.name}
        </MenuItem>
        <MenuItem onClick={() => { setParticipantMenu(null); navigate("ContactDetailScreen"); }} sx={{ fontSize: 14 }}>
          View contact
        </MenuItem>
        {isAdmin && !participantMenu?.participant.isYou && !participantMenu?.participant.isAdmin && (
          <MenuItem onClick={() => { setParticipantMenu(null); setSnackbarMsg(`${participantMenu?.participant.name} is now an admin`); }} sx={{ fontSize: 14 }}>
            Make group admin
          </MenuItem>
        )}
        {isAdmin && !participantMenu?.participant.isYou && (
          <MenuItem onClick={() => { setRemoveDialog(participantMenu!.participant); setParticipantMenu(null); }} sx={{ fontSize: 14, color: "#EF5350" }}>
            Remove from group
          </MenuItem>
        )}
        <MenuItem onClick={() => setParticipantMenu(null)} sx={{ fontSize: 14, color: "#EF5350" }}>
          Report
        </MenuItem>
      </Menu>

      {/* Exit group dialog */}
      <Dialog open={exitDialog} onClose={() => setExitDialog(false)}
        PaperProps={{ sx: { bgcolor: "#1F2C34", color: "#fff", borderRadius: 2, minWidth: 280 } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>Exit group?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: alpha("#fff", 0.7) }}>
            Are you sure you want to exit "{groupName}"?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setExitDialog(false)} sx={{ color: alpha("#fff", 0.7) }}>Cancel</Button>
          <Button onClick={() => { setExitDialog(false); navigate("HomeScreen"); }} sx={{ color: "#EF5350" }}>Exit</Button>
        </DialogActions>
      </Dialog>

      {/* Remove participant dialog */}
      <Dialog open={Boolean(removeDialog)} onClose={() => setRemoveDialog(null)}
        PaperProps={{ sx: { bgcolor: "#1F2C34", color: "#fff", borderRadius: 2, minWidth: 280 } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>Remove participant?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: alpha("#fff", 0.7) }}>
            Remove {removeDialog?.name} from "{groupName}"?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRemoveDialog(null)} sx={{ color: alpha("#fff", 0.7) }}>Cancel</Button>
          <Button onClick={() => { setRemoveDialog(null); setSnackbarMsg(`${removeDialog?.name} removed from group`); }} sx={{ color: "#EF5350" }}>Remove</Button>
        </DialogActions>
      </Dialog>

      {/* Edit group name dialog */}
      <Dialog open={editNameDialog} onClose={() => setEditNameDialog(false)}
        PaperProps={{ sx: { bgcolor: "#1F2C34", color: "#fff", borderRadius: 2, minWidth: 300 } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>Group subject</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            value={editNameValue}
            onChange={(e) => setEditNameValue(e.target.value)}
            inputProps={{ maxLength: 100 }}
            variant="standard"
            sx={{ "& .MuiInput-root": { color: "#fff" }, "& .MuiInput-underline:before": { borderColor: alpha("#fff", 0.3) }, "& .MuiInput-underline:after": { borderColor: "#00A884" } }}
          />
          <Typography variant="caption" sx={{ color: alpha("#fff", 0.4), float: "right", mt: 0.5 }}>
            {editNameValue.length} / 100
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditNameDialog(false)} sx={{ color: alpha("#fff", 0.7) }}>Cancel</Button>
          <Button onClick={() => { setGroupName(editNameValue); setEditNameDialog(false); }} sx={{ color: "#00A884" }} disabled={!editNameValue.trim()}>Save</Button>
        </DialogActions>
      </Dialog>

      {/* Edit description dialog */}
      <Dialog open={editDescDialog} onClose={() => setEditDescDialog(false)}
        PaperProps={{ sx: { bgcolor: "#1F2C34", color: "#fff", borderRadius: 2, minWidth: 300 } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>Group description</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            multiline
            rows={4}
            value={editDescValue}
            onChange={(e) => setEditDescValue(e.target.value)}
            inputProps={{ maxLength: 512 }}
            variant="standard"
            sx={{ "& .MuiInput-root": { color: "#fff" }, "& .MuiInput-underline:before": { borderColor: alpha("#fff", 0.3) }, "& .MuiInput-underline:after": { borderColor: "#00A884" } }}
          />
          <Typography variant="caption" sx={{ color: alpha("#fff", 0.4), float: "right", mt: 0.5 }}>
            {editDescValue.length} / 512
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDescDialog(false)} sx={{ color: alpha("#fff", 0.7) }}>Cancel</Button>
          <Button onClick={() => { setDescription(editDescValue); setEditDescDialog(false); }} sx={{ color: "#00A884" }} disabled={editDescValue.length > 512}>Save</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(snackbarMsg)}
        autoHideDuration={3000}
        onClose={() => setSnackbarMsg("")}
        message={snackbarMsg}
      />
    </Box>
  );
}