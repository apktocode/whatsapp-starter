import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import Switch from "@mui/material/Switch";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Snackbar from "@mui/material/Snackbar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ChatIcon from "@mui/icons-material/Chat";
import PhoneIcon from "@mui/icons-material/Phone";
import VideoCallIcon from "@mui/icons-material/VideoCall";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import LockIcon from "@mui/icons-material/Lock";
import TimerIcon from "@mui/icons-material/Timer";
import NotificationsOffIcon from "@mui/icons-material/NotificationsOff";
import InstagramIcon from "@mui/icons-material/Instagram";
import BlockIcon from "@mui/icons-material/Block";
import ReportIcon from "@mui/icons-material/Report";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

const MEDIA_ITEMS = [
  { id: 1, src: "https://picsum.photos/seed/media1/160/160" },
  { id: 2, src: "https://picsum.photos/seed/media2/160/160" },
  { id: 3, src: "https://picsum.photos/seed/media3/160/160" },
];

export default function ContactDetailScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [muted, setMuted] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [blockDialogOpen, setBlockDialogOpen] = useState(false);
  const [reportChecked, setReportChecked] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const contactName = "Priya Nair";

  function handleBlock() {
    setBlockDialogOpen(false);
    setSnackbarOpen(true);
    setTimeout(() => navigate("BlockedContactsScreen"), 1200);
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21", color: "#E9EDEF", overflowY: "auto" }}>
      {/* Top bar */}
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          bgcolor: "#202C33",
          display: "flex",
          alignItems: "center",
          px: 1,
          minHeight: 56,
        }}
      >
        <IconButton onClick={() => navigate("ContactsHubScreen")} sx={{ color: "#E9EDEF", mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ flex: 1, fontSize: 18, fontWeight: 600, color: "#E9EDEF" }}>
          Contact info
        </Typography>
        <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ color: "#E9EDEF" }}>
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Overflow Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#E9EDEF" } }}
      >
        <MenuItem onClick={() => { setMenuAnchor(null); }} sx={{ color: "#E9EDEF" }}>Edit</MenuItem>
        <MenuItem onClick={() => { setMenuAnchor(null); }} sx={{ color: "#E9EDEF" }}>Share</MenuItem>
        <MenuItem onClick={() => { setMenuAnchor(null); setBlockDialogOpen(true); }} sx={{ color: "#E9EDEF" }}>Block</MenuItem>
        <MenuItem onClick={() => { setMenuAnchor(null); }} sx={{ color: "#E9EDEF" }}>Report</MenuItem>
      </Menu>

      {/* Profile Header */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 3,
          px: 2,
          bgcolor: "#202C33",
        }}
      >
        <Box
          onClick={() => {}}
          sx={{ cursor: "pointer", mb: 2 }}
        >
          <Avatar
            src="https://picsum.photos/seed/priya/200/200"
            sx={{ width: 100, height: 100, border: "3px solid #00A884" }}
          />
        </Box>
        <Typography sx={{ fontSize: 22, fontWeight: 700, color: "#E9EDEF", mb: 0.5 }}>
          {contactName}
        </Typography>
        <Typography sx={{ fontSize: 14, color: "#8696A0" }}>
          +91 98765 43210
        </Typography>
        <Typography sx={{ fontSize: 13, color: "#8696A0", mt: 0.5 }}>
          Last seen today at 11:14 AM
        </Typography>

        {/* Action Buttons */}
        <Box sx={{ display: "flex", gap: 3, mt: 3 }}>
          <Box
            sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5, cursor: "pointer" }}
            onClick={() => navigate("ConversationScreen")}
          >
            <Box sx={{ bgcolor: "#00A884", borderRadius: "50%", width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ChatIcon sx={{ color: "#fff", fontSize: 24 }} />
            </Box>
            <Typography sx={{ color: "#8696A0", fontSize: 12 }}>Message</Typography>
          </Box>
          <Box
            sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5, cursor: "pointer" }}
            onClick={() => {}}
          >
            <Box sx={{ bgcolor: "#00A884", borderRadius: "50%", width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <PhoneIcon sx={{ color: "#fff", fontSize: 24 }} />
            </Box>
            <Typography sx={{ color: "#8696A0", fontSize: 12 }}>Audio</Typography>
          </Box>
          <Box
            sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5, cursor: "pointer" }}
            onClick={() => {}}
          >
            <Box sx={{ bgcolor: "#00A884", borderRadius: "50%", width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <VideoCallIcon sx={{ color: "#fff", fontSize: 24 }} />
            </Box>
            <Typography sx={{ color: "#8696A0", fontSize: 12 }}>Video</Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ mt: 1 }} />

      {/* About Section */}
      <Box sx={{ bgcolor: "#202C33", px: 2, py: 2 }}>
        <Typography sx={{ color: "#00A884", fontSize: 13, fontWeight: 600, mb: 1 }}>About</Typography>
        <Typography sx={{ color: "#E9EDEF", fontSize: 15 }}>At work 🏢</Typography>
      </Box>

      <Box sx={{ mt: 1 }} />

      {/* Phone Section */}
      <Box sx={{ bgcolor: "#202C33", px: 2, py: 2 }}>
        <Typography sx={{ color: "#00A884", fontSize: 13, fontWeight: 600, mb: 1 }}>Phone</Typography>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box>
            <Typography sx={{ color: "#E9EDEF", fontSize: 15 }}>+91 98765 43210</Typography>
            <Typography sx={{ color: "#8696A0", fontSize: 12 }}>Mobile</Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton onClick={() => navigate("ConversationScreen")} sx={{ color: "#00A884" }}>
              <ChatIcon />
            </IconButton>
            <IconButton sx={{ color: "#00A884" }}>
              <PhoneIcon />
            </IconButton>
            <IconButton sx={{ color: "#00A884" }}>
              <VideoCallIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>

      <Box sx={{ mt: 1 }} />

      {/* Media, Links and Docs */}
      <Box
        sx={{ bgcolor: "#202C33", px: 2, py: 2, cursor: "pointer" }}
        onClick={() => navigate("MediaGalleryScreen")}
      >
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5 }}>
          <Typography sx={{ color: "#E9EDEF", fontSize: 15, fontWeight: 500 }}>
            Media, links and docs
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <Typography sx={{ color: "#8696A0", fontSize: 13 }}>14</Typography>
            <KeyboardArrowRightIcon sx={{ color: "#8696A0", fontSize: 20 }} />
          </Box>
        </Box>
        <Box sx={{ display: "flex", gap: 1 }}>
          {MEDIA_ITEMS.map((item) => (
            <Box
              key={item.id}
              sx={{
                width: 80,
                height: 80,
                borderRadius: 1,
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <Box
                component="img"
                src={item.src}
                alt="media"
                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ mt: 1 }} />

      {/* Linked Accounts */}
      <Box sx={{ bgcolor: "#202C33", px: 2, py: 2 }}>
        <Typography sx={{ color: "#E9EDEF", fontSize: 15, fontWeight: 500, mb: 1 }}>
          Linked Accounts
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <InstagramIcon sx={{ color: "#E9EDEF", fontSize: 20 }} />
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ color: "#E9EDEF", fontSize: 14 }}>Instagram</Typography>
            <Typography sx={{ color: "#8696A0", fontSize: 12 }}>2 posts shared</Typography>
          </Box>
          <KeyboardArrowRightIcon sx={{ color: "#8696A0", fontSize: 20 }} />
        </Box>
      </Box>

      <Box sx={{ mt: 1 }} />

      {/* Settings Rows */}
      <Box sx={{ bgcolor: "#202C33" }}>
        {/* Disappearing Messages */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 1.5,
            minHeight: 56,
            cursor: "pointer",
            "&:hover": { bgcolor: "#2A3942" },
          }}
          onClick={() => {}}
        >
          <TimerIcon sx={{ color: "#8696A0", mr: 2, fontSize: 22 }} />
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ color: "#E9EDEF", fontSize: 15 }}>Disappearing messages</Typography>
            <Typography sx={{ color: "#8696A0", fontSize: 13 }}>Off</Typography>
          </Box>
          <KeyboardArrowRightIcon sx={{ color: "#8696A0" }} />
        </Box>

        <Divider sx={{ ml: 8, borderColor: "#2A3942" }} />

        {/* Encryption */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 1.5,
            minHeight: 56,
            cursor: "pointer",
            "&:hover": { bgcolor: "#2A3942" },
          }}
          onClick={() => {}}
        >
          <LockIcon sx={{ color: "#8696A0", mr: 2, fontSize: 22 }} />
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ color: "#E9EDEF", fontSize: 15 }}>Encryption</Typography>
            <Typography sx={{ color: "#8696A0", fontSize: 13 }}>
              Messages and calls are end-to-end encrypted. Tap to verify.
            </Typography>
          </Box>
          <KeyboardArrowRightIcon sx={{ color: "#8696A0" }} />
        </Box>

        <Divider sx={{ ml: 8, borderColor: "#2A3942" }} />

        {/* Mute Notifications */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 1.5,
            minHeight: 56,
            cursor: "pointer",
          }}
        >
          <NotificationsOffIcon sx={{ color: "#8696A0", mr: 2, fontSize: 22 }} />
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ color: "#E9EDEF", fontSize: 15 }}>Mute notifications</Typography>
          </Box>
          <Switch
            checked={muted}
            onChange={(e) => setMuted(e.target.checked)}
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": { color: "#00A884" },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#00A884" },
            }}
          />
        </Box>
      </Box>

      <Box sx={{ mt: 1 }} />

      {/* Add to Favorites */}
      <Box sx={{ bgcolor: "#202C33" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 1.5,
            minHeight: 56,
            cursor: "pointer",
            "&:hover": { bgcolor: "#2A3942" },
          }}
          onClick={() => setFavorite((f) => !f)}
        >
          {favorite ? (
            <StarIcon sx={{ color: "#FFD600", mr: 2, fontSize: 22 }} />
          ) : (
            <StarBorderIcon sx={{ color: "#8696A0", mr: 2, fontSize: 22 }} />
          )}
          <Typography sx={{ color: "#E9EDEF", fontSize: 15 }}>
            {favorite ? "Remove from favorites" : "Add to favorites"}
          </Typography>
        </Box>

        <Divider sx={{ ml: 8, borderColor: "#2A3942" }} />

        {/* Create Group */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 1.5,
            minHeight: 56,
            cursor: "pointer",
            "&:hover": { bgcolor: "#2A3942" },
          }}
          onClick={() => navigate("CreateGroupScreen")}
        >
          <GroupAddIcon sx={{ color: "#8696A0", mr: 2, fontSize: 22 }} />
          <Typography sx={{ color: "#E9EDEF", fontSize: 15 }}>
            Create group with {contactName}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ mt: 1 }} />

      {/* Block & Report */}
      <Box sx={{ bgcolor: "#202C33" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 1.5,
            minHeight: 56,
            cursor: "pointer",
            "&:hover": { bgcolor: "#2A3942" },
          }}
          onClick={() => setBlockDialogOpen(true)}
        >
          <BlockIcon sx={{ color: "#F15C6D", mr: 2, fontSize: 22 }} />
          <Typography sx={{ color: "#F15C6D", fontSize: 15 }}>
            Block {contactName}
          </Typography>
        </Box>

        <Divider sx={{ ml: 8, borderColor: "#2A3942" }} />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 1.5,
            minHeight: 56,
            cursor: "pointer",
            "&:hover": { bgcolor: "#2A3942" },
          }}
          onClick={() => {}}
        >
          <ReportIcon sx={{ color: "#F15C6D", mr: 2, fontSize: 22 }} />
          <Typography sx={{ color: "#F15C6D", fontSize: 15 }}>
            Report {contactName}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ height: 32 }} />

      {/* Block Confirmation Dialog */}
      <Dialog
        open={blockDialogOpen}
        onClose={() => setBlockDialogOpen(false)}
        PaperProps={{
          sx: {
            bgcolor: "#233138",
            color: "#E9EDEF",
            borderRadius: 2,
            mx: 2,
            width: "100%",
          },
        }}
      >
        <DialogTitle sx={{ color: "#E9EDEF", fontWeight: 700, fontSize: 18, pb: 1 }}>
          Block {contactName}?
        </DialogTitle>
        <DialogContent sx={{ pb: 1 }}>
          <Typography sx={{ color: "#E9EDEF", fontSize: 14, mb: 2, lineHeight: 1.5 }}>
            Blocked contacts will no longer be able to call you or send you messages.{" "}
            <Typography
              component="span"
              sx={{ color: "#00A884", cursor: "pointer", fontSize: 14 }}
              onClick={() => {}}
            >
              Learn more
            </Typography>
          </Typography>
          <FormControlLabel
            control={
              <Checkbox
                checked={reportChecked}
                onChange={(e) => setReportChecked(e.target.checked)}
                sx={{
                  color: "#8696A0",
                  "&.Mui-checked": { color: "#00A884" },
                }}
              />
            }
            label={
              <Typography sx={{ color: "#E9EDEF", fontSize: 14 }}>
                Report {contactName}
              </Typography>
            }
          />
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2, gap: 1 }}>
          <Button
            onClick={() => setBlockDialogOpen(false)}
            sx={{ color: "#00A884", textTransform: "none", fontSize: 15, fontWeight: 600 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleBlock}
            sx={{
              bgcolor: "#00A884",
              color: "#fff",
              textTransform: "none",
              fontSize: 15,
              fontWeight: 600,
              borderRadius: 2,
              px: 2,
              "&:hover": { bgcolor: "#008c6e" },
            }}
            variant="contained"
          >
            Block
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbarOpen}
        onClose={() => setSnackbarOpen(false)}
        message={`${contactName} blocked`}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        ContentProps={{ sx: { bgcolor: "#2A3942", color: "#E9EDEF" } }}
      />
    </Box>
  );
}