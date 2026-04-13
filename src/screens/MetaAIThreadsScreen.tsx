import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Avatar from "@mui/material/Avatar";
import Fab from "@mui/material/Fab";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AddIcon from "@mui/icons-material/Add";
import WifiOffIcon from "@mui/icons-material/WifiOff";

const threads = [
  {
    id: "t1",
    preview: "How do I enable two-step verification?",
    timestamp: "Today, 10:30 AM",
    lastMessage: "To enable two-step verification: Go to Settings > Account...",
  },
  {
    id: "t2",
    preview: "Why are my messages not delivering?",
    timestamp: "Yesterday, 3:14 PM",
    lastMessage: "If messages aren't delivering, check your internet connection...",
  },
  {
    id: "t3",
    preview: "How do I backup my WhatsApp chats?",
    timestamp: "Dec 12, 2:00 PM",
    lastMessage: "To back up your chats: Go to Settings > Chats > Chat backup...",
  },
  {
    id: "t4",
    preview: "Can I use WhatsApp on multiple devices?",
    timestamp: "Dec 10, 9:45 AM",
    lastMessage: "Yes! WhatsApp supports up to 4 linked devices. Go to Settings > Linked Devices...",
  },
];

export default function MetaAIThreadsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [noConnectionDialog, setNoConnectionDialog] = useState(false);
  const [aiIntroDialog, setAiIntroDialog] = useState(false);

  const handleNewChat = () => {
    setMenuAnchor(null);
    // Simulate: show AI intro bottom sheet
    setAiIntroDialog(true);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      <AppBar position="static" sx={{ bgcolor: "#1F2C34", boxShadow: "none" }}>
        <Toolbar>
          <IconButton edge="start" onClick={() => navigate("HomeScreen")} sx={{ color: "#AEBAC1", mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Avatar sx={{ bgcolor: "#0063F7", width: 34, height: 34, mr: 1.5 }}>
            <AutoAwesomeIcon sx={{ fontSize: 18, color: "#fff" }} />
          </Avatar>
          <Typography variant="h6" sx={{ flexGrow: 1, color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 700, fontSize: "1.1rem" }}>
            Meta AI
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
            <MenuItem onClick={handleNewChat} sx={{ color: "#E9EDEF", minWidth: 160 }}>
              New chat
            </MenuItem>
            <MenuItem onClick={() => { setMenuAnchor(null); navigate("HelpCenterScreen"); }} sx={{ color: "#E9EDEF" }}>
              Help
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflow: "auto" }}>
        {/* Intro header */}
        <Box
          sx={{
            bgcolor: "#1F2C34",
            px: 3,
            py: 3,
            borderBottom: "1px solid #2A3942",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Avatar sx={{ width: 52, height: 52, bgcolor: "#0063F7" }}>
            <AutoAwesomeIcon sx={{ fontSize: 26, color: "#fff" }} />
          </Avatar>
          <Box>
            <Typography variant="subtitle1" sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 700 }}>
              Meta AI
            </Typography>
            <Typography variant="body2" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.82rem" }}>
              Your AI assistant from Meta
            </Typography>
          </Box>
        </Box>

        {threads.length === 0 ? (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", py: 8, px: 4 }}>
            <AutoAwesomeIcon sx={{ color: "#2A3942", fontSize: 64, mb: 2 }} />
            <Typography variant="h6" sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", mb: 1, textAlign: "center" }}>
              Start a conversation
            </Typography>
            <Typography variant="body2" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", textAlign: "center" }}>
              Ask Meta AI anything about WhatsApp or general topics.
            </Typography>
          </Box>
        ) : (
          <List disablePadding>
            {threads.map((thread, i) => (
              <Box key={thread.id}>
                <ListItem
                  onClick={() => navigate("MetaAIChatScreen")}
                  sx={{
                    cursor: "pointer",
                    py: 1.5,
                    px: 2,
                    minHeight: 72,
                    "&:hover": { bgcolor: "#1F2C34" },
                    "&:active": { bgcolor: "#2A3942" },
                  }}
                >
                  <Avatar sx={{ bgcolor: "#0063F7", mr: 2, width: 46, height: 46, flexShrink: 0 }}>
                    <AutoAwesomeIcon sx={{ fontSize: 22, color: "#fff" }} />
                  </Avatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.95rem", fontWeight: 600 }} noWrap>
                          {thread.preview}
                        </Typography>
                        <Typography sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.75rem", ml: 1, flexShrink: 0 }}>
                          {thread.timestamp}
                        </Typography>
                      </Box>
                    }
                    secondary={
                      <Typography sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.85rem" }} noWrap>
                        {thread.lastMessage}
                      </Typography>
                    }
                  />
                </ListItem>
                {i < threads.length - 1 && <Divider sx={{ bgcolor: "#2A3942", ml: 8 }} />}
              </Box>
            ))}
          </List>
        )}
      </Box>

      {/* FAB */}
      <Fab
        onClick={handleNewChat}
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          bgcolor: "#00A884",
          color: "#111B21",
          "&:hover": { bgcolor: "#06CF9C" },
          zIndex: 10,
        }}
      >
        <AddIcon />
      </Fab>

      {/* AI Intro Bottom Sheet */}
      <Dialog
        open={aiIntroDialog}
        onClose={() => setAiIntroDialog(false)}
        PaperProps={{
          sx: {
            bgcolor: "#1F2C34",
            borderRadius: "16px 16px 0 0",
            mx: 0,
            mb: 0,
            width: "100%",
            maxWidth: "100%",
            position: "fixed",
            bottom: 0,
            m: 0,
            px: 3,
            pb: 3,
          },
        }}
        sx={{ "& .MuiDialog-container": { alignItems: "flex-end" } }}
      >
        <Box sx={{ display: "flex", justifyContent: "center", pt: 2, pb: 1 }}>
          <Box sx={{ width: 36, height: 4, bgcolor: "#2A3942", borderRadius: 2 }} />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
          <Avatar sx={{ bgcolor: "#0063F7", width: 48, height: 48 }}>
            <AutoAwesomeIcon sx={{ fontSize: 24, color: "#fff" }} />
          </Avatar>
          <Typography variant="h6" sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 700 }}>
            Get help from Meta AI
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.9rem", lineHeight: 1.6, mb: 3 }}>
          Our AI assistant can help answer your questions quickly. Start a chat to get help with WhatsApp features, troubleshooting, and more.
        </Typography>
        <Button
          fullWidth
          variant="contained"
          onClick={() => { setAiIntroDialog(false); navigate("MetaAIChatScreen"); }}
          sx={{
            bgcolor: "#00A884",
            color: "#111B21",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            fontWeight: 700,
            fontSize: "1rem",
            borderRadius: 6,
            py: 1.5,
            textTransform: "none",
            mb: 1.5,
            "&:hover": { bgcolor: "#06CF9C" },
          }}
        >
          Start chat
        </Button>
        <Button
          fullWidth
          variant="text"
          onClick={() => setAiIntroDialog(false)}
          sx={{
            color: "#8696A0",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            fontWeight: 600,
            fontSize: "0.95rem",
            borderRadius: 6,
            py: 1.5,
            textTransform: "none",
          }}
        >
          No thanks
        </Button>
      </Dialog>

      {/* No Connection Dialog */}
      <Dialog
        open={noConnectionDialog}
        onClose={() => setNoConnectionDialog(false)}
        PaperProps={{ sx: { bgcolor: "#233138", borderRadius: 3, mx: 2 } }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", px: 3, pt: 3, pb: 1 }}>
          <WifiOffIcon sx={{ color: "#EF4444", fontSize: 48, mb: 2 }} />
        </Box>
        <DialogTitle sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 700, textAlign: "center", pt: 0 }}>
          No internet connection
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.9rem", textAlign: "center" }}>
            You are not connected to the internet. Please check your connection and try again.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
          <Button
            onClick={() => setNoConnectionDialog(false)}
            sx={{ color: "#00A884", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", textTransform: "none", fontWeight: 700, px: 4 }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}