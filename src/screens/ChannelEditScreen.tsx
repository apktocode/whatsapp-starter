import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Snackbar from "@mui/material/Snackbar";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CameraAltIcon from "@mui/icons-material/CameraAlt";

const INITIAL_NAME = "TechInsider Daily";
const INITIAL_ABOUT = "Breaking tech news and analysis every morning. Follow for exclusive deep-dives on AI, gadgets, and the future of the web.";
const INITIAL_PHOTO = "https://picsum.photos/200/200?random=10";

const NAME_MAX = 100;
const ABOUT_MAX = 512;

export default function ChannelEditScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [name, setName] = useState(INITIAL_NAME);
  const [about, setAbout] = useState(INITIAL_ABOUT);
  const [photo, setPhoto] = useState(INITIAL_PHOTO);
  const [discardDialog, setDiscardDialog] = useState(false);
  const [snackbar, setSnackbar] = useState("");

  const hasChanges = name !== INITIAL_NAME || about !== INITIAL_ABOUT || photo !== INITIAL_PHOTO;
  const canSave = hasChanges && name.trim().length > 0 && name.length <= NAME_MAX;

  const handleBack = () => {
    if (hasChanges) {
      setDiscardDialog(true);
    } else {
      navigate("ChannelInfoScreen");
    }
  };

  const handleSave = () => {
    setSnackbar("Channel updated successfully");
    setTimeout(() => navigate("ChannelInfoScreen"), 1200);
  };

  return (
    <Box sx={{ bgcolor: "#111B21", minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#1f2c34" }}>
        <Toolbar sx={{ gap: 1 }}>
          <IconButton onClick={handleBack} sx={{ color: "#aebac1", mr: 0.5 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flex: 1, color: "#e9edef", fontWeight: 600, fontSize: "1rem" }}>
            Edit channel
          </Typography>
          <Button
            onClick={handleSave}
            disabled={!canSave}
            sx={{
              color: canSave ? "#00a884" : "#3b5960",
              fontWeight: 600,
              textTransform: "none",
              fontSize: "0.95rem",
              minWidth: 0,
            }}
          >
            Save
          </Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ px: 3, py: 3, display: "flex", flexDirection: "column", gap: 3, overflowY: "auto", flex: 1 }}>
        {/* Profile Photo */}
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Box sx={{ position: "relative", cursor: "pointer" }} onClick={() => setSnackbar("Photo picker opened")}>
            <Avatar src={photo} sx={{ width: 100, height: 100 }} />
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                right: 0,
                bgcolor: "#00a884",
                borderRadius: "50%",
                width: 32,
                height: 32,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CameraAltIcon sx={{ color: "#fff", fontSize: 18 }} />
            </Box>
          </Box>
        </Box>

        {/* Channel Name */}
        <Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5 }}>
            <Typography sx={{ color: "#00a884", fontSize: "0.82rem", fontWeight: 600 }}>
              Channel name
            </Typography>
            <Typography sx={{ color: "#8696a0", fontSize: "0.78rem" }}>
              {name.length}/{NAME_MAX}
            </Typography>
          </Box>
          <TextField
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            variant="standard"
            error={name.trim().length === 0 || name.length > NAME_MAX}
            helperText={
              name.trim().length === 0
                ? "Channel name cannot be empty"
                : name.length > NAME_MAX
                ? `Name must be ${NAME_MAX} characters or fewer`
                : ""
            }
            inputProps={{ maxLength: NAME_MAX + 10 }}
            sx={{
              "& .MuiInputBase-input": { color: "#e9edef", fontSize: "0.97rem" },
              "& .MuiInput-underline:before": { borderBottomColor: "#3b5960" },
              "& .MuiInput-underline:after": { borderBottomColor: "#00a884" },
              "& .MuiFormHelperText-root": { color: "#ef5350" },
            }}
          />
        </Box>

        {/* About */}
        <Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5 }}>
            <Typography sx={{ color: "#00a884", fontSize: "0.82rem", fontWeight: 600 }}>
              About
            </Typography>
            <Typography sx={{ color: "#8696a0", fontSize: "0.78rem" }}>
              {about.length}/{ABOUT_MAX}
            </Typography>
          </Box>
          <TextField
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            fullWidth
            variant="standard"
            multiline
            minRows={3}
            placeholder="Add your About"
            inputProps={{ maxLength: ABOUT_MAX + 10 }}
            sx={{
              "& .MuiInputBase-input": { color: "#e9edef", fontSize: "0.97rem" },
              "& .MuiInput-underline:before": { borderBottomColor: "#3b5960" },
              "& .MuiInput-underline:after": { borderBottomColor: "#00a884" },
              "& .MuiInputBase-input::placeholder": { color: "#8696a0" },
            }}
          />
        </Box>
      </Box>

      {/* Discard Dialog */}
      <Dialog
        open={discardDialog}
        onClose={() => setDiscardDialog(false)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#e9edef", borderRadius: 2, mx: 2 } }}
      >
        <DialogTitle sx={{ color: "#e9edef" }}>Discard changes?</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#8696a0" }}>
            Your unsaved changes will be lost.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDiscardDialog(false)} sx={{ color: "#00a884" }}>
            Keep editing
          </Button>
          <Button onClick={() => navigate("ChannelInfoScreen")} sx={{ color: "#ef5350" }}>
            Discard
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(snackbar)}
        autoHideDuration={2500}
        onClose={() => setSnackbar("")}
        message={snackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
}