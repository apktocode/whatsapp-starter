import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Switch from "@mui/material/Switch";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Snackbar from "@mui/material/Snackbar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import NotificationsOffIcon from "@mui/icons-material/NotificationsOff";
import EditIcon from "@mui/icons-material/Edit";
import PeopleIcon from "@mui/icons-material/People";
import InsightsIcon from "@mui/icons-material/Insights";
import SearchIcon from "@mui/icons-material/Search";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import FlagIcon from "@mui/icons-material/Flag";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import VerifiedIcon from "@mui/icons-material/Verified";
import { AppToolbar } from "../components/AppToolbar";

const CHANNEL = {
  name: "TechInsider Daily",
  followers: 84321,
  about: "Breaking tech news and analysis delivered every morning. Follow for exclusive deep-dives on AI, gadgets, and the future of the web.",
  verified: true,
  isAdmin: true,
  photo: "https://picsum.photos/200/200?random=10",
  lastUpdate: "Today, 9:14 AM",
  admins: [
    { id: "1", name: "You (owner)", role: "Owner", avatar: "https://picsum.photos/40/40?random=20" },
    { id: "2", name: "Sarah M.", role: "Admin", avatar: "https://picsum.photos/40/40?random=21" },
  ],
};

export default function ChannelInfoScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [muted, setMuted] = useState(false);
  const [unfollowDialog, setUnfollowDialog] = useState(false);
  const [snackbar, setSnackbar] = useState("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const formatFollowers = (n: number) => n.toLocaleString();

  return (
    <Box sx={{ bgcolor: "#111B21", minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <AppToolbar
        title="Channel info"
        onBack={() => navigate("ChannelsListScreen")}
        actions={
          CHANNEL.isAdmin ? (
            <>
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ color: "#aebac1" }}>
                <MoreVertIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                PaperProps={{ sx: { bgcolor: "#233138", color: "#e9edef" } }}
              >
                <MenuItem onClick={() => { setAnchorEl(null); navigate("ChannelEditScreen"); }}>
                  Edit
                </MenuItem>
              </Menu>
            </>
          ) : undefined
        }
      />

      <Box sx={{ overflowY: "auto", flex: 1, pb: 4 }}>
        {/* Profile Section */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", pt: 3, pb: 2, px: 2 }}>
          <Avatar
            src={CHANNEL.photo}
            sx={{ width: 100, height: 100, cursor: "pointer", mb: 1.5 }}
            onClick={() => {}}
          />
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <Typography variant="h6" sx={{ color: "#e9edef", fontWeight: 700, fontSize: "1.2rem" }}>
              {CHANNEL.name}
            </Typography>
            {CHANNEL.verified && <VerifiedIcon sx={{ color: "#00a884", fontSize: 20 }} />}
          </Box>
          <Typography sx={{ color: "#8696a0", fontSize: "0.85rem", mt: 0.5 }}>
            {formatFollowers(CHANNEL.followers)} followers
          </Typography>
        </Box>

        <Divider sx={{ borderColor: "#2a3942" }} />

        {/* About Section */}
        <Box sx={{ px: 3, py: 2 }}>
          <Typography sx={{ color: "#00a884", fontSize: "0.78rem", fontWeight: 600, mb: 0.5, textTransform: "uppercase", letterSpacing: 0.5 }}>
            About
          </Typography>
          <Typography sx={{ color: "#e9edef", fontSize: "0.95rem", lineHeight: 1.5 }}>
            {CHANNEL.about}
          </Typography>
        </Box>

        <Divider sx={{ borderColor: "#2a3942" }} />

        {/* Notifications */}
        <List disablePadding>
          <ListItem sx={{ px: 3, py: 1.5, display: "flex", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <NotificationsOffIcon sx={{ color: "#8696a0" }} />
              <Typography sx={{ color: "#e9edef" }}>Mute notifications</Typography>
            </Box>
            <Switch
              checked={muted}
              onChange={(e) => setMuted(e.target.checked)}
              sx={{
                "& .MuiSwitch-switchBase.Mui-checked": { color: "#00a884" },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#00a884" },
              }}
            />
          </ListItem>
        </List>

        <Divider sx={{ borderColor: "#2a3942" }} />

        {/* Admin Controls */}
        {CHANNEL.isAdmin && (
          <>
            <Box sx={{ px: 3, pt: 2, pb: 0.5 }}>
              <Typography sx={{ color: "#00a884", fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>
                Admin controls
              </Typography>
            </Box>
            <List disablePadding>
              <ListItem
                component="div"
                onClick={() => navigate("ChannelEditScreen")}
                sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: "#1f2c34" } }}
              >
                <EditIcon sx={{ color: "#8696a0", mr: 2 }} />
                <Typography sx={{ color: "#e9edef" }}>Edit channel</Typography>
              </ListItem>
              <ListItem
                component="div"
                onClick={() => setSnackbar("Invite link copied!")}
                sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: "#1f2c34" } }}
              >
                <PersonAddIcon sx={{ color: "#8696a0", mr: 2 }} />
                <Typography sx={{ color: "#e9edef" }}>Invite followers</Typography>
              </ListItem>
              <ListItem
                component="div"
                onClick={() => navigate("ChannelInsightsScreen")}
                sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: "#1f2c34" } }}
              >
                <InsightsIcon sx={{ color: "#8696a0", mr: 2 }} />
                <Typography sx={{ color: "#e9edef" }}>View insights</Typography>
              </ListItem>
              <ListItem
                component="div"
                onClick={() => navigate("SelectChannelOwnerScreen")}
                sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: "#1f2c34" } }}
              >
                <SwapHorizIcon sx={{ color: "#8696a0", mr: 2 }} />
                <Typography sx={{ color: "#e9edef" }}>Transfer ownership</Typography>
              </ListItem>
            </List>
            <Divider sx={{ borderColor: "#2a3942" }} />
          </>
        )}

        {/* Admins Section */}
        {CHANNEL.isAdmin && (
          <>
            <Box sx={{ px: 3, pt: 2, pb: 0.5 }}>
              <Typography sx={{ color: "#00a884", fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>
                Admins
              </Typography>
            </Box>
            <List disablePadding>
              {CHANNEL.admins.map((admin) => (
                <ListItem key={admin.id} sx={{ px: 3, py: 1.2 }}>
                  <Avatar src={admin.avatar} sx={{ width: 42, height: 42, mr: 2 }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ color: "#e9edef", fontWeight: 500 }}>{admin.name}</Typography>
                  </Box>
                  <Chip
                    label={admin.role}
                    size="small"
                    sx={{ bgcolor: "#1f2c34", color: "#8696a0", fontSize: "0.7rem" }}
                  />
                </ListItem>
              ))}
            </List>

            <ListItem
              component="div"
              onClick={() => navigate("ChannelMembersSearchScreen")}
              sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: "#1f2c34" } }}
            >
              <SearchIcon sx={{ color: "#8696a0", mr: 2 }} />
              <Box>
                <Typography sx={{ color: "#e9edef" }}>Search followers</Typography>
                <Typography sx={{ color: "#8696a0", fontSize: "0.82rem" }}>
                  {formatFollowers(CHANNEL.followers)} followers
                </Typography>
              </Box>
            </ListItem>

            <Divider sx={{ borderColor: "#2a3942" }} />
          </>
        )}

        {/* Footer Actions */}
        <List disablePadding sx={{ mt: 1 }}>
          <ListItem
            component="div"
            onClick={() => navigate("ReportProblemScreen")}
            sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: "#1f2c34" } }}
          >
            <FlagIcon sx={{ color: "#ef5350", mr: 2 }} />
            <Typography sx={{ color: "#ef5350" }}>Report channel</Typography>
          </ListItem>
          <ListItem
            component="div"
            onClick={() => setUnfollowDialog(true)}
            sx={{ px: 3, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: "#1f2c34" } }}
          >
            <ExitToAppIcon sx={{ color: "#ef5350", mr: 2 }} />
            <Typography sx={{ color: "#ef5350" }}>Unfollow channel</Typography>
          </ListItem>
        </List>
      </Box>

      {/* Unfollow Dialog */}
      <Dialog
        open={unfollowDialog}
        onClose={() => setUnfollowDialog(false)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#e9edef", borderRadius: 2, mx: 2 } }}
      >
        <DialogTitle sx={{ color: "#e9edef" }}>Unfollow channel?</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#8696a0" }}>
            You will stop receiving updates from TechInsider Daily.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUnfollowDialog(false)} sx={{ color: "#00a884" }}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setUnfollowDialog(false);
              setSnackbar("You have left TechInsider Daily");
              setTimeout(() => navigate("ChannelsListScreen"), 1500);
            }}
            sx={{ color: "#ef5350" }}
          >
            Unfollow
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(snackbar)}
        autoHideDuration={3000}
        onClose={() => setSnackbar("")}
        message={snackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
}