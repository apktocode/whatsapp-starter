import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Divider from "@mui/material/Divider";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PhoneIcon from "@mui/icons-material/Phone";
import InfoIcon from "@mui/icons-material/Info";
import PersonIcon from "@mui/icons-material/Person";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const MAX_NAME = 25;

export default function MyProfileScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [name, setName] = useState("Carlos Mendez");
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState("Carlos Mendez");
  const [photoDialogOpen, setPhotoDialogOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");

  const handleSaveName = () => {
    if (tempName.trim().length === 0) return;
    setName(tempName.trim());
    setEditingName(false);
    setSnackbarMsg("Name updated");
    setSnackbarOpen(true);
  };

  const handleDeletePhoto = () => {
    setDeleteConfirmOpen(false);
    setPhotoDialogOpen(false);
    setSnackbarMsg("Profile photo removed");
    setSnackbarOpen(true);
  };

  const photoOptions = [
    { icon: <CameraAltIcon />, label: "Take photo", action: () => setPhotoDialogOpen(false) },
    { icon: <PhotoLibraryIcon />, label: "Choose from gallery", action: () => setPhotoDialogOpen(false) },
    { icon: <VisibilityIcon />, label: "View photo", action: () => setPhotoDialogOpen(false) },
    { icon: <DeleteIcon />, label: "Delete photo", action: () => { setPhotoDialogOpen(false); setDeleteConfirmOpen(true); } },
  ];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      {/* Header */}
      <Box sx={{ bgcolor: "#1F2C34", px: 1, pt: 5, pb: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton onClick={() => navigate("SettingsScreen")} sx={{ color: "#aaa" }}>
          <ArrowBackIcon />
        </IconButton>
        {editingName ? (
          <>
            <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: "1.1rem", flex: 1 }}>
              Edit name
            </Typography>
            <IconButton onClick={handleSaveName} sx={{ color: "#25D366" }}>
              <CheckIcon />
            </IconButton>
          </>
        ) : (
          <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: "1.1rem", flex: 1 }}>
            Profile
          </Typography>
        )}
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Avatar Section */}
        <Box
          sx={{
            bgcolor: "#1F2C34",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 4,
            mb: 1,
          }}
        >
          <Box sx={{ position: "relative", cursor: "pointer" }} onClick={() => setPhotoDialogOpen(true)}>
            <Avatar
              src="https://picsum.photos/seed/carlos/200/200"
              sx={{ width: 120, height: 120, border: "3px solid #25D366" }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: 4,
                right: 4,
                bgcolor: "#25D366",
                borderRadius: "50%",
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid #1F2C34",
              }}
            >
              <CameraAltIcon sx={{ fontSize: 18, color: "#fff" }} />
            </Box>
          </Box>
        </Box>

        {/* Profile Fields */}
        <Box sx={{ bgcolor: "#1F2C34", mx: 0, mb: 1 }}>
          {/* Name Field */}
          <Box sx={{ px: 3, py: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
              <PersonIcon sx={{ fontSize: 18, color: "#25D366", mr: 1 }} />
              <Typography sx={{ color: "#25D366", fontSize: "0.78rem", fontWeight: 600, letterSpacing: 0.5 }}>
                YOUR NAME
              </Typography>
            </Box>
            {editingName ? (
              <Box>
                <TextField
                  fullWidth
                  autoFocus
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value.slice(0, MAX_NAME))}
                  variant="standard"
                  inputProps={{ maxLength: MAX_NAME }}
                  sx={{
                    "& .MuiInputBase-input": { color: "#E9EDEF", fontSize: "1.1rem" },
                    "& .MuiInput-underline:before": { borderBottomColor: "#8696A0" },
                    "& .MuiInput-underline:after": { borderBottomColor: "#25D366" },
                  }}
                />
                <Typography sx={{ color: "#8696A0", fontSize: "0.75rem", textAlign: "right", mt: 0.5 }}>
                  {tempName.length} / {MAX_NAME}
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 0.5 }}>
                <Typography sx={{ color: "#E9EDEF", fontSize: "1.1rem" }}>{name}</Typography>
                <IconButton
                  size="small"
                  onClick={() => { setTempName(name); setEditingName(true); }}
                  sx={{ color: "#8696A0" }}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              </Box>
            )}
          </Box>

          <Divider sx={{ bgcolor: alpha("#fff", 0.06), ml: 5 }} />

          {/* About Field */}
          <ListItemButton
            onClick={() => navigate("SettingsScreen")}
            sx={{ px: 3, py: 2, "&:hover": { bgcolor: alpha("#fff", 0.04) } }}
          >
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
                <InfoIcon sx={{ fontSize: 18, color: "#25D366", mr: 1 }} />
                <Typography sx={{ color: "#25D366", fontSize: "0.78rem", fontWeight: 600, letterSpacing: 0.5 }}>
                  ABOUT
                </Typography>
              </Box>
              <Typography sx={{ color: "#E9EDEF", fontSize: "1rem", mt: 0.5 }}>
                Entrepreneur. Coffee lover. 🚀
              </Typography>
            </Box>
            <EditIcon sx={{ color: "#8696A0", fontSize: 20 }} />
          </ListItemButton>

          <Divider sx={{ bgcolor: alpha("#fff", 0.06), ml: 5 }} />

          {/* Phone Field */}
          <Box sx={{ px: 3, py: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
              <PhoneIcon sx={{ fontSize: 18, color: "#25D366", mr: 1 }} />
              <Typography sx={{ color: "#25D366", fontSize: "0.78rem", fontWeight: 600, letterSpacing: 0.5 }}>
                PHONE
              </Typography>
            </Box>
            <Typography sx={{ color: "#E9EDEF", fontSize: "1rem", mt: 0.5 }}>
              +1 (415) 555-0182
            </Typography>
          </Box>
        </Box>

        {/* Username Section */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 1 }}>
          <ListItemButton
            onClick={() => navigate("UsernameEditScreen")}
            sx={{ px: 3, py: 2, "&:hover": { bgcolor: alpha("#fff", 0.04) } }}
          >
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
                <AlternateEmailIcon sx={{ fontSize: 18, color: "#25D366", mr: 1 }} />
                <Typography sx={{ color: "#25D366", fontSize: "0.78rem", fontWeight: 600, letterSpacing: 0.5 }}>
                  USERNAME
                </Typography>
              </Box>
              <Typography sx={{ color: "#8696A0", fontSize: "0.9rem", mt: 0.5 }}>
                Add a username so people can find you
              </Typography>
            </Box>
            <ChevronRightIcon sx={{ color: "#8696A0" }} />
          </ListItemButton>
        </Box>

        {/* Privacy Checkup */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 1 }}>
          <ListItemButton
            onClick={() => navigate("PrivacyCheckupScreen")}
            sx={{ px: 3, py: 2, "&:hover": { bgcolor: alpha("#fff", 0.04) } }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <Box sx={{ width: 32, height: 32, borderRadius: "50%", bgcolor: alpha("#25D366", 0.15), display: "flex", alignItems: "center", justifyContent: "center" }}>
                <VisibilityIcon sx={{ fontSize: 18, color: "#25D366" }} />
              </Box>
            </ListItemIcon>
            <ListItemText
              primary={<Typography sx={{ color: "#E9EDEF", fontSize: "0.95rem" }}>Privacy checkup</Typography>}
              secondary={<Typography sx={{ color: "#8696A0", fontSize: "0.78rem" }}>Review your privacy settings</Typography>}
            />
            <ChevronRightIcon sx={{ color: "#8696A0" }} />
          </ListItemButton>
        </Box>

        <Box sx={{ textAlign: "center", py: 3 }}>
          <Typography sx={{ color: "#8696A0", fontSize: "0.75rem" }}>
            Your profile information is end-to-end encrypted
          </Typography>
        </Box>
      </Box>

      {/* Photo Options Dialog */}
      <Dialog
        open={photoDialogOpen}
        onClose={() => setPhotoDialogOpen(false)}
        PaperProps={{ sx: { bgcolor: "#1F2C34", borderRadius: 3, m: 2, width: "100%" } }}
      >
        <DialogTitle sx={{ color: "#E9EDEF", fontSize: "1.1rem", pb: 0 }}>
          Profile photo
        </DialogTitle>
        <DialogContent sx={{ p: 0, mt: 1 }}>
          <List disablePadding>
            {photoOptions.map((opt) => (
              <ListItemButton key={opt.label} onClick={opt.action} sx={{ px: 3, py: 1.5 }}>
                <ListItemIcon sx={{ color: "#8696A0", minWidth: 40 }}>{opt.icon}</ListItemIcon>
                <ListItemText primary={<Typography sx={{ color: "#E9EDEF" }}>{opt.label}</Typography>} />
              </ListItemButton>
            ))}
          </List>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm Dialog */}
      <Dialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        PaperProps={{ sx: { bgcolor: "#1F2C34", borderRadius: 3, m: 2 } }}
      >
        <DialogTitle sx={{ color: "#E9EDEF" }}>Delete profile photo?</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#8696A0" }}>Your profile photo will be removed.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)} sx={{ color: "#8696A0" }}>Cancel</Button>
          <Button onClick={handleDeletePhoto} sx={{ color: "#FF4444" }}>Delete</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2500}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMsg}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        ContentProps={{ sx: { bgcolor: "#2A3942", color: "#E9EDEF" } }}
      />
    </Box>
  );
}