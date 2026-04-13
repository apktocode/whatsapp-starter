import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";

export default function ContactUsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [description, setDescription] = useState("");
  const [discardDialogOpen, setDiscardDialogOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);

  const handleBack = () => {
    if (description.trim().length > 0) {
      setDiscardDialogOpen(true);
    } else {
      navigate("HelpCenterScreen");
    }
  };

  const handleDiscard = () => {
    setDiscardDialogOpen(false);
    setDescription("");
    navigate("HelpCenterScreen");
  };

  const handleNext = () => {
    setMenuAnchor(null);
    navigate("ReportProblemScreen");
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      <AppBar position="static" sx={{ bgcolor: "#1F2C34", elevation: 0, boxShadow: "none" }}>
        <Toolbar>
          <IconButton edge="start" onClick={handleBack} sx={{ color: "#AEBAC1", mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 600, fontSize: "1.1rem" }}>
            Contact us
          </Typography>
          <IconButton onClick={handleMenuOpen} sx={{ color: "#AEBAC1" }}>
            <MoreVertIcon />
          </IconButton>
          <Menu
            anchorEl={menuAnchor}
            open={Boolean(menuAnchor)}
            onClose={handleMenuClose}
            PaperProps={{ sx: { bgcolor: "#233138", color: "#E9EDEF" } }}
          >
            <MenuItem
              onClick={handleNext}
              disabled={description.trim().length === 0}
              sx={{ color: description.trim().length === 0 ? "#8696A0" : "#E9EDEF", minWidth: 120 }}
            >
              Next
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflow: "auto", px: 2, py: 3 }}>
        <Typography
          variant="body2"
          sx={{
            color: "#8696A0",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            fontSize: "0.9rem",
            lineHeight: 1.6,
            mb: 3,
          }}
        >
          We will review your message and follow up by email.{" "}
          <Typography
            component="span"
            onClick={() => navigate("HelpCenterScreen")}
            sx={{
              color: "#00A884",
              cursor: "pointer",
              fontSize: "inherit",
              fontFamily: "inherit",
              textDecoration: "underline",
            }}
          >
            Read our Help Center article to learn more about how we can help.
          </Typography>
        </Typography>

        <TextField
          multiline
          minRows={6}
          maxRows={12}
          fullWidth
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your problem"
          variant="outlined"
          sx={{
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
            "& .MuiInputBase-input::placeholder": {
              color: "#8696A0",
              opacity: 1,
            },
          }}
        />

        <Typography
          variant="caption"
          sx={{
            color: "#8696A0",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            display: "block",
            mt: 1,
            fontSize: "0.78rem",
          }}
        >
          {description.trim().length === 0 ? "Please describe your problem in more detail." : ""}
        </Typography>

        <Box sx={{ mt: 3, p: 2, bgcolor: "#1F2C34", borderRadius: 2, borderLeft: "3px solid #00A884" }}>
          <Typography
            variant="body2"
            sx={{
              color: "#8696A0",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontSize: "0.85rem",
              lineHeight: 1.6,
            }}
          >
            For payments support in India, contact us via{" "}
            <Typography
              component="span"
              onClick={() => navigate("HelpCenterScreen")}
              sx={{
                color: "#00A884",
                cursor: "pointer",
                fontSize: "inherit",
                fontFamily: "inherit",
                textDecoration: "underline",
              }}
            >
              WhatsApp Pay Help
            </Typography>
            .
          </Typography>
        </Box>
      </Box>

      <Box sx={{ p: 2, borderTop: "1px solid #2A3942" }}>
        <Button
          fullWidth
          variant="contained"
          disabled={description.trim().length === 0}
          onClick={handleNext}
          sx={{
            bgcolor: "#00A884",
            color: "#111B21",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            fontWeight: 700,
            fontSize: "1rem",
            borderRadius: 6,
            py: 1.5,
            textTransform: "none",
            "&:disabled": {
              bgcolor: "#2A3942",
              color: "#8696A0",
            },
            "&:hover": {
              bgcolor: "#06CF9C",
            },
          }}
        >
          Next
        </Button>
      </Box>

      {/* Discard Dialog */}
      <Dialog
        open={discardDialogOpen}
        onClose={() => setDiscardDialogOpen(false)}
        PaperProps={{ sx: { bgcolor: "#233138", borderRadius: 3, mx: 2 } }}
      >
        <DialogTitle sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 700 }}>
          Discard draft?
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.95rem" }}>
            If you go back now, your message will be discarded and not sent to support.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button
            onClick={() => setDiscardDialogOpen(false)}
            sx={{ color: "#00A884", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", textTransform: "none", fontWeight: 600 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDiscard}
            sx={{ color: "#EF4444", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", textTransform: "none", fontWeight: 600 }}
          >
            Discard
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}