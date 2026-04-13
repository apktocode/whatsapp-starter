import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemText from "@mui/material/ListItemText";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import Fab from "@mui/material/Fab";
import { useState } from "react";
import { AppToolbar } from "../components/AppToolbar";
import { UserAvatar } from "../components/UserAvatar";
import AddIcon from "@mui/icons-material/Add";
import BlockIcon from "@mui/icons-material/Block";

const BLOCKED = [
  { id: "1", name: "John Martinez", phone: "+1 (555) 234-5678", avatar: "https://picsum.photos/seed/b1/80/80" },
  { id: "2", name: "Sarah Williams", phone: "+1 (555) 876-5432", avatar: "https://picsum.photos/seed/b2/80/80" },
  { id: "3", name: "Unknown (+44 7700 900123)", phone: "+44 7700 900123", avatar: "" },
];

export default function BlockedContactsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [blocked, setBlocked] = useState(BLOCKED);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleUnblock = (id: string) => {
    setBlocked((prev) => prev.filter((c) => c.id !== id));
    setSelectedId(null);
  };

  const selected = blocked.find((c) => c.id === selectedId);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default" }}>
      <AppToolbar title="Blocked contacts" onBack={() => navigate("PrivacySettingsScreen")} />

      <Box sx={{ flex: 1, overflowY: "auto", pb: 10 }}>
        {blocked.length === 0 ? (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pt: 8, px: 4 }}>
            <BlockIcon sx={{ fontSize: 72, color: "text.disabled", mb: 2 }} />
            <Typography variant="h6" sx={{ color: "text.secondary", textAlign: "center" }}>
              No blocked contacts
            </Typography>
            <Typography variant="body2" sx={{ color: "text.disabled", textAlign: "center", mt: 1 }}>
              You have not blocked anyone. Blocked contacts cannot send you messages or call you.
            </Typography>
          </Box>
        ) : (
          <>
            <Typography variant="body2" sx={{ color: "text.secondary", px: 2, py: 1.5, fontSize: "0.8rem" }}>
              {blocked.length} blocked contact{blocked.length !== 1 ? "s" : ""}
            </Typography>
            <List disablePadding>
              {blocked.map((contact) => (
                <ListItem
                  key={contact.id}
                  onClick={() => setSelectedId(contact.id)}
                  sx={{
                    py: 1.5,
                    px: 2,
                    cursor: "pointer",
                    "&:active": { bgcolor: "action.selected" },
                    minHeight: 72,
                  }}
                >
                  <ListItemAvatar>
                    <UserAvatar
                      name={contact.name}
                      src={contact.avatar || undefined}
                      size={48}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={contact.name}
                    secondary={contact.phone}
                    primaryTypographyProps={{ fontWeight: 600, fontSize: "0.95rem" }}
                    secondaryTypographyProps={{ fontSize: "0.8rem", color: "text.secondary" }}
                  />
                </ListItem>
              ))}
            </List>
          </>
        )}
      </Box>

      <Fab
        onClick={() => navigate("ContactsHubScreen")}
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          bgcolor: "#25D366",
          "&:hover": { bgcolor: "#1da851" },
          color: "#fff",
        }}
      >
        <AddIcon />
      </Fab>

      <Dialog open={Boolean(selectedId)} onClose={() => setSelectedId(null)} PaperProps={{ sx: { borderRadius: 3, bgcolor: "background.paper" } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>Unblock {selected?.name}?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {selected?.name} will be able to call you and send you messages again.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2 }}>
          <Button onClick={() => setSelectedId(null)} sx={{ color: "text.secondary" }}>
            Cancel
          </Button>
          <Button
            onClick={() => selectedId && handleUnblock(selectedId)}
            sx={{ color: "#25D366", fontWeight: 700 }}
          >
            Unblock
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}