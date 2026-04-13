import { useState, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Snackbar from "@mui/material/Snackbar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CloseIcon from "@mui/icons-material/Close";

const MAX_SCREENSHOTS = 3;

export default function ReportProblemScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [description, setDescription] = useState("");
  const [screenshots, setScreenshots] = useState<(string | null)[]>([null, null, null]);
  const [includeDebug, setIncludeDebug] = useState(false);
  const [email, setEmail] = useState("user@example.com");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [snackbar, setSnackbar] = useState("");
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [permissionDialog, setPermissionDialog] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [slotMenuAnchor, setSlotMenuAnchor] = useState<null | HTMLElement>(null);
  const [slotMenuIndex, setSlotMenuIndex] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleImages = [
    "https://picsum.photos/200/200?random=101",
    "https://picsum.photos/200/200?random=102",
    "https://picsum.photos/200/200?random=103",
  ];

  const handleSend = () => {
    setMenuAnchor(null);
    const wordCount = description.trim().split(/\s+/).filter(Boolean).length;
    if (wordCount < 10) {
      setError("Your message is too short. Please add more detail.");
      return;
    }
    setError("");
    setSending(true);
    setTimeout(() => {
      setSending(false);
      navigate("HelpCenterScreen");
    }, 2000);
  };

  const handleSlotTap = (index: number, event: React.MouseEvent<HTMLElement>) => {
    if (screenshots[index]) {
      setSlotMenuIndex(index);
      setSlotMenuAnchor(event.currentTarget);
    } else {
      setSelectedSlot(index);
      // Simulate picking a sample image
      const newScreenshots = [...screenshots];
      newScreenshots[index] = sampleImages[index % sampleImages.length];
      setScreenshots(newScreenshots);
      setSnackbar("Screenshot added");
    }
  };

  const handleRemoveSlot = () => {
    if (slotMenuIndex !== null) {
      const newScreenshots = [...screenshots];
      newScreenshots[slotMenuIndex] = null;
      setScreenshots(newScreenshots);
    }
    setSlotMenuAnchor(null);
    setSlotMenuIndex(null);
  };

  const handleChangeSlot = () => {
    if (slotMenuIndex !== null) {
      const newScreenshots = [...screenshots];
      newScreenshots[slotMenuIndex] = sampleImages[(slotMenuIndex + 1) % sampleImages.length];
      setScreenshots(newScreenshots);
    }
    setSlotMenuAnchor(null);
    setSlotMenuIndex(null);
    setSnackbar("Screenshot replaced");
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      <AppBar position="static" sx={{ bgcolor: "#1F2C34", boxShadow: "none" }}>
        <Toolbar>
          <IconButton edge="start" onClick={() => navigate("HelpCenterScreen")} sx={{ color: "#AEBAC1", mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 600, fontSize: "1.1rem" }}>
            Describe the problem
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
            <MenuItem onClick={handleSend} sx={{ color: "#E9EDEF", minWidth: 120 }}>
              Send
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflow: "auto", px: 2, py: 2 }}>
        {/* Description */}
        <TextField
          multiline
          minRows={5}
          maxRows={10}
          fullWidth
          value={description}
          onChange={(e) => { setDescription(e.target.value); setError(""); }}
          placeholder="Please describe your issue in detail"
          variant="outlined"
          error={!!error}
          sx={{
            mb: 0.5,
            "& .MuiOutlinedInput-root": {
              bgcolor: "#1F2C34",
              color: "#E9EDEF",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontSize: "0.95rem",
              borderRadius: 2,
              "& fieldset": { borderColor: error ? "#EF4444" : "#2A3942" },
              "&:hover fieldset": { borderColor: error ? "#EF4444" : "#00A884" },
              "&.Mui-focused fieldset": { borderColor: error ? "#EF4444" : "#00A884" },
            },
            "& .MuiInputBase-input::placeholder": {
              color: "#8696A0",
              opacity: 1,
            },
          }}
        />
        {error ? (
          <Typography variant="caption" sx={{ color: "#EF4444", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", display: "block", mb: 2, fontSize: "0.78rem" }}>
            {error}
          </Typography>
        ) : (
          <Box sx={{ mb: 2 }} />
        )}

        {/* Screenshot Slots */}
        <Typography variant="body2" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", mb: 1.5, fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: 0.5 }}>
          Screenshots (optional)
        </Typography>
        <Box sx={{ display: "flex", gap: 1.5, mb: 3 }}>
          {screenshots.map((src, index) => (
            <Box
              key={index}
              onClick={(e) => handleSlotTap(index, e)}
              aria-label={src ? "Screenshot " + (index + 1) : "Add screenshot"}
              sx={{
                width: 80,
                height: 80,
                borderRadius: 2,
                bgcolor: "#1F2C34",
                border: "2px dashed #2A3942",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                overflow: "hidden",
                position: "relative",
                flexShrink: 0,
                "&:hover": { borderColor: "#00A884" },
              }}
            >
              {src ? (
                <Box
                  component="img"
                  src={src}
                  alt={"Screenshot " + (index + 1)}
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <AddPhotoAlternateIcon sx={{ color: "#8696A0", fontSize: 28 }} />
              )}
            </Box>
          ))}
        </Box>

        {/* Slot context menu */}
        <Menu
          anchorEl={slotMenuAnchor}
          open={Boolean(slotMenuAnchor)}
          onClose={() => { setSlotMenuAnchor(null); setSlotMenuIndex(null); }}
          PaperProps={{ sx: { bgcolor: "#233138", color: "#E9EDEF" } }}
        >
          <MenuItem onClick={handleChangeSlot} sx={{ color: "#E9EDEF" }}>Change</MenuItem>
          <MenuItem onClick={handleRemoveSlot} sx={{ color: "#EF4444" }}>Remove</MenuItem>
        </Menu>

        {/* Debug info */}
        <FormControlLabel
          control={
            <Checkbox
              checked={includeDebug}
              onChange={(e) => setIncludeDebug(e.target.checked)}
              sx={{
                color: "#2A3942",
                "&.Mui-checked": { color: "#00A884" },
              }}
            />
          }
          label={
            <Typography sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.9rem" }}>
              Include debug info
            </Typography>
          }
          sx={{ mb: 2 }}
        />

        {/* Email */}
        <Typography variant="body2" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", mb: 1, fontSize: "0.85rem" }}>
          Email address (for follow-up)
        </Typography>
        <TextField
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          variant="outlined"
          type="email"
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              bgcolor: "#1F2C34",
              color: "#E9EDEF",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontSize: "0.95rem",
              borderRadius: 2,
              "& fieldset": { borderColor: "#2A3942" },
              "&:hover fieldset": { borderColor: "#00A884" },
              "&.Mui-focused fieldset": { borderColor: "#00A884" },
            },
            "& .MuiInputBase-input::placeholder": { color: "#8696A0", opacity: 1 },
          }}
        />
      </Box>

      <Box sx={{ p: 2, borderTop: "1px solid #2A3942" }}>
        <Button
          fullWidth
          variant="contained"
          onClick={handleSend}
          sx={{
            bgcolor: "#00A884",
            color: "#111B21",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            fontWeight: 700,
            fontSize: "1rem",
            borderRadius: 6,
            py: 1.5,
            textTransform: "none",
            "&:hover": { bgcolor: "#06CF9C" },
          }}
        >
          Send
        </Button>
      </Box>

      {/* Sending dialog */}
      <Dialog
        open={sending}
        PaperProps={{ sx: { bgcolor: "#233138", borderRadius: 3, px: 4, py: 3, alignItems: "center", display: "flex", flexDirection: "column", gap: 2 } }}
      >
        <CircularProgress sx={{ color: "#00A884" }} />
        <Typography sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
          Sending...
        </Typography>
      </Dialog>

      {/* Permission dialog */}
      <Dialog
        open={permissionDialog}
        onClose={() => setPermissionDialog(false)}
        PaperProps={{ sx: { bgcolor: "#233138", borderRadius: 3, mx: 2 } }}
      >
        <DialogTitle sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
          Allow photos access
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.9rem" }}>
            To attach screenshots, WhatsApp needs access to your photos. Please allow access in Settings.
          </Typography>
        </DialogContent>
      </Dialog>

      <Snackbar
        open={!!snackbar}
        autoHideDuration={2500}
        onClose={() => setSnackbar("")}
        message={snackbar}
        ContentProps={{ sx: { bgcolor: "#2A3942", color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" } }}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
}