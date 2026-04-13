import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import CloseIcon from "@mui/icons-material/Close";

const ADMINS = [
  { id: "1", name: "Sarah Mitchell", phone: "+1 (415) 555-0193", avatar: "https://picsum.photos/40/40?random=21" },
  { id: "2", name: "James Okonkwo", phone: "+44 7700 900123", avatar: "https://picsum.photos/40/40?random=22" },
  { id: "3", name: "Priya Sharma", phone: "+91 98765 43210", avatar: "https://picsum.photos/40/40?random=23" },
];

export default function SelectChannelOwnerScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [confirmAdmin, setConfirmAdmin] = useState<typeof ADMINS[0] | null>(null);
  const [snackbar, setSnackbar] = useState("");

  const handleTransfer = () => {
    if (!confirmAdmin) return;
    setConfirmAdmin(null);
    setSnackbar(`Ownership transferred to ${confirmAdmin.name}`);
    setTimeout(() => navigate("ChannelInfoScreen"), 2000);
  };

  return (
    <Box sx={{ bgcolor: "#111B21", minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#1f2c34" }}>
        <Toolbar>
          <IconButton onClick={() => navigate("ChannelInfoScreen")} sx={{ color: "#aebac1", mr: 1 }}>
            <CloseIcon />
          </IconButton>
          <Typography variant="h6" sx={{ color: "#e9edef", fontWeight: 600, fontSize: "1rem", flex: 1 }}>
            Select an admin.
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ px: 3, py: 2 }}>
        <Typography sx={{ color: "#8696a0", fontSize: "0.85rem" }}>
          Choose an admin to transfer channel ownership to. You will become an admin after the transfer.
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "#2a3942" }} />

      <List disablePadding sx={{ flex: 1, overflowY: "auto" }}>
        {ADMINS.map((admin, i) => (
          <Box key={admin.id}>
            <ListItem
              component="div"
              onClick={() => setConfirmAdmin(admin)}
              sx={{
                px: 2,
                py: 1.5,
                cursor: "pointer",
                minHeight: 72,
                "&:hover": { bgcolor: "#1f2c34" },
              }}
            >
              <Avatar src={admin.avatar} sx={{ width: 48, height: 48, mr: 2 }} />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ color: "#e9edef", fontWeight: 600, fontSize: "0.97rem" }}>
                  {admin.name}
                </Typography>
                <Typography sx={{ color: "#8696a0", fontSize: "0.82rem" }}>
                  {admin.phone}
                </Typography>
              </Box>
              <Chip
                label="Admin"
                size="small"
                sx={{ bgcolor: "#1f2c34", color: "#8696a0", fontSize: "0.7rem", border: "1px solid #2a3942" }}
              />
            </ListItem>
            {i < ADMINS.length - 1 && <Divider sx={{ borderColor: "#2a3942", ml: 8 }} />}
          </Box>
        ))}
      </List>

      {/* Confirmation Dialog */}
      <Dialog
        open={Boolean(confirmAdmin)}
        onClose={() => setConfirmAdmin(null)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#e9edef", borderRadius: 2, mx: 2 } }}
      >
        <DialogTitle sx={{ color: "#e9edef", fontSize: "1rem" }}>Transfer ownership</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#8696a0", fontSize: "0.9rem" }}>
            Are you sure you want to make{" "}
            <Typography component="span" sx={{ color: "#e9edef", fontWeight: 600 }}>
              {confirmAdmin?.name}
            </Typography>{" "}
            the owner of this channel? You will become an admin.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmAdmin(null)} sx={{ color: "#00a884" }}>
            Cancel
          </Button>
          <Button onClick={handleTransfer} sx={{ color: "#ef5350", fontWeight: 600 }}>
            Transfer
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