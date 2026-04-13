import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import CircularProgress from "@mui/material/CircularProgress";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CloseIcon from "@mui/icons-material/Close";
import LinkIcon from "@mui/icons-material/Link";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";

type FlowStep =
  | "main"
  | "explainer"
  | "feedback"
  | "removing_account"
  | "account_linking";

const PHONE_NUMBER = "+1 (555) 867-5309";
const REMOVAL_PHONE = "+44 7911 123456";

const DELETION_REASONS = [
  "I have a second account",
  "I don't find WhatsApp useful",
  "Privacy concerns",
  "I'm switching to a different app",
  "I don't use WhatsApp anymore",
  "Too many ads or spam",
  "Other",
];

const WARNING_BULLETS = [
  "Delete your account info and profile photo",
  "Delete your message history",
  "Delete you from all your WhatsApp groups",
  "Delete your Google Account backup",
  "Delete your payment account",
];

const REMOVE_BULLETS = [
  "Your message history will be deleted from this phone",
  "Your Google Account backup will be deleted",
  "You'll be signed out of WhatsApp Web and Desktop",
];

interface BulletItemProps {
  text: string;
}

const BulletItem: React.FC<BulletItemProps> = ({ text }) => (
  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, mb: 1.5 }}>
    <FiberManualRecordIcon
      sx={{ fontSize: 8, mt: "7px", color: "error.light", flexShrink: 0 }}
    />
    <Typography variant="body2" sx={{ color: "text.primary", lineHeight: 1.6 }}>
      {text}
    </Typography>
  </Box>
);

export default function DeleteAccountScreen({
  navigate,
}: {
  navigate: (screen: string) => void;
}) {
  const [step, setStep] = useState<FlowStep>("main");
  const [showProgress, setShowProgress] = useState(false);
  const [showOfflineDialog, setShowOfflineDialog] = useState(false);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");
  const [comments, setComments] = useState("");
  const [reasonMenuAnchor, setReasonMenuAnchor] =
    useState<null | HTMLElement>(null);
  const [showAccountLinking, setShowAccountLinking] = useState(false);

  const handleDeletePress = () => {
    // Simulate offline check randomly for demo purposes - always online for demo
    setShowProgress(true);
    setTimeout(() => {
      setShowProgress(false);
      navigate("WelcomeScreen");
    }, 2000);
  };

  const handleFeedbackDelete = () => {
    setShowProgress(true);
    setTimeout(() => {
      setShowProgress(false);
      navigate("WelcomeScreen");
    }, 2000);
  };

  const renderMainScreen = () => (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100dvh",
        bgcolor: "background.default",
      }}
    >
      <AppBar
        position="static"
        elevation={0}
        sx={{ bgcolor: "#1F2C34", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => navigate("SettingsScreen")}
            sx={{ mr: 1 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 500 }}>
            Delete account
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflowY: "auto", pb: 3 }}>
        {/* Avatar/Illustration */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pt: 4,
            pb: 3,
            px: 3,
          }}
        >
          <Box
            sx={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              background:
                "linear-gradient(135deg, #FF4757 0%, #C0392B 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 3,
              boxShadow: "0 8px 32px rgba(255,71,87,0.3)",
            }}
          >
            <PersonOffIcon sx={{ fontSize: 48, color: "white" }} />
          </Box>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              textAlign: "center",
              mb: 1,
              color: "text.primary",
            }}
          >
            Delete your account?
          </Typography>

          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              color: "text.secondary",
              lineHeight: 1.6,
            }}
          >
            This action cannot be undone. Please review what will be deleted
            below.
          </Typography>
        </Box>

        {/* Warning Section */}
        <Box sx={{ px: 3, mb: 3 }}>
          <Paper
            elevation={0}
            sx={{
              bgcolor: alpha("#FF4757", 0.08),
              border: "1px solid",
              borderColor: alpha("#FF4757", 0.2),
              borderRadius: 2,
              p: 2,
            }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
            >
              <WarningAmberIcon sx={{ color: "error.light", fontSize: 20 }} />
              <Typography
                variant="subtitle2"
                sx={{ color: "error.light", fontWeight: 600 }}
              >
                Deleting your account will:
              </Typography>
            </Box>

            {WARNING_BULLETS.map((bullet, i) => (
              <BulletItem key={i} text={bullet} />
            ))}
          </Paper>
        </Box>

        {/* Phone Number Section */}
        <Box sx={{ px: 3, mb: 4 }}>
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", textBlockStart: "0px", mb: 0.5, display: "block" }}
          >
            Your phone number
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              py: 1.5,
              px: 2,
              bgcolor: "background.paper",
              borderRadius: 2,
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Typography
              variant="body1"
              sx={{ color: "text.primary", fontWeight: 500 }}
            >
              {PHONE_NUMBER}
            </Typography>
            <Button
              size="small"
              sx={{ color: "#00A884", textTransform: "none", minWidth: 0 }}
              onClick={() => {}}
            >
              Change
            </Button>
          </Box>
        </Box>

        {/* Quick actions section */}
        <Box sx={{ px: 3, mb: 3 }}>
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", mb: 1, display: "block" }}
          >
            Other options
          </Typography>
          <Paper
            elevation={0}
            sx={{
              bgcolor: "background.paper",
              borderRadius: 2,
              border: "1px solid rgba(255,255,255,0.08)",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                px: 2,
                py: 1.5,
                cursor: "pointer",
                "&:hover": { bgcolor: "rgba(255,255,255,0.04)" },
              }}
              onClick={() => setStep("removing_account")}
            >
              <RemoveCircleOutlineIcon
                sx={{ color: "text.secondary", fontSize: 20 }}
              />
              <Box>
                <Typography variant="body2" sx={{ color: "text.primary" }}>
                  Remove an account
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  Remove a linked account from this device
                </Typography>
              </Box>
            </Box>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                px: 2,
                py: 1.5,
                cursor: "pointer",
                "&:hover": { bgcolor: "rgba(255,255,255,0.04)" },
              }}
              onClick={() => setShowAccountLinking(true)}
            >
              <LinkIcon sx={{ color: "text.secondary", fontSize: 20 }} />
              <Box>
                <Typography variant="body2" sx={{ color: "text.primary" }}>
                  Link Instagram account
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  Connect your Meta accounts
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>
      </Box>

      {/* Bottom Buttons */}
      <Box
        sx={{
          px: 3,
          pb: 4,
          pt: 2,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          bgcolor: "background.default",
        }}
      >
        <Button
          fullWidth
          variant="contained"
          startIcon={<DeleteOutlineIcon />}
          onClick={() => setStep("explainer")}
          sx={{
            bgcolor: "#FF4757",
            color: "white",
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600,
            textTransform: "none",
            fontSize: "1rem",
            "&:hover": { bgcolor: "#E63946" },
            mb: 1.5,
          }}
        >
          Delete my account
        </Button>
        <Button
          fullWidth
          variant="outlined"
          onClick={() => navigate("SettingsScreen")}
          sx={{
            borderColor: "rgba(255,255,255,0.2)",
            color: "text.primary",
            py: 1.5,
            borderRadius: 2,
            textTransform: "none",
            fontSize: "1rem",
            "&:hover": { borderColor: "rgba(255,255,255,0.4)", bgcolor: "transparent" },
          }}
        >
          Cancel
        </Button>
      </Box>

      {/* Progress Dialog */}
      <Dialog
        open={showProgress}
        PaperProps={{
          sx: {
            bgcolor: "background.paper",
            borderRadius: 3,
            p: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            minWidth: 200,
          },
        }}
      >
        <CircularProgress size={48} sx={{ color: "#00A884" }} />
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Deleting your account...
        </Typography>
      </Dialog>

      {/* Offline Dialog */}
      <Dialog
        open={showOfflineDialog}
        onClose={() => setShowOfflineDialog(false)}
        PaperProps={{
          sx: { bgcolor: "background.paper", borderRadius: 3, mx: 3 },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            color: "text.primary",
          }}
        >
          <WifiOffIcon sx={{ color: "error.light" }} />
          No internet connection
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Make sure your phone has an active connection and try again.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={() => setShowOfflineDialog(false)}
            sx={{ color: "text.secondary", textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              setShowOfflineDialog(false);
              handleDeletePress();
            }}
            sx={{ color: "#00A884", textTransform: "none", fontWeight: 600 }}
          >
            Try again
          </Button>
        </DialogActions>
      </Dialog>

      {/* Account Linking Dialog */}
      <Dialog
        open={showAccountLinking}
        onClose={() => setShowAccountLinking(false)}
        fullScreen
        PaperProps={{ sx: { bgcolor: "background.default" } }}
      >
        <AccountLinkingContent onClose={() => setShowAccountLinking(false)} />
      </Dialog>
    </Box>
  );

  const renderExplainerScreen = () => (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100dvh",
        bgcolor: "background.default",
      }}
    >
      <AppBar
        position="static"
        elevation={0}
        sx={{ bgcolor: "#1F2C34", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => setStep("main")}
            sx={{ mr: 1 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 500 }}>
            Delete account
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflowY: "auto", px: 3, pt: 4, pb: 3 }}>
        {/* Illustration */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 4,
          }}
        >
          <Box
            sx={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #2D3748 0%, #1A202C 100%)",
              border: "3px solid rgba(255,71,87,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <img
              src="https://picsum.photos/80/80?random=42"
              alt="Profile"
              style={{ width: 80, height: 80, borderRadius: "50%", opacity: 0.6 }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: 4,
                right: 4,
                width: 32,
                height: 32,
                borderRadius: "50%",
                bgcolor: "#FF4757",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CloseIcon sx={{ fontSize: 18, color: "white" }} />
            </Box>
          </Box>
        </Box>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            textAlign: "center",
            mb: 2,
            color: "text.primary",
          }}
        >
          Before you delete your account
        </Typography>

        <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            color: "text.secondary",
            mb: 4,
            lineHeight: 1.8,
          }}
        >
          Deleting your account will erase your message history, remove you from
          your groups, and delete your backup.
        </Typography>

        <Paper
          elevation={0}
          sx={{
            bgcolor: "background.paper",
            borderRadius: 2,
            p: 3,
            border: "1px solid rgba(255,255,255,0.08)",
            mb: 3,
          }}
        >
          {[
            {
              icon: "💬",
              title: "Messages deleted",
              desc: "All your chats and message history will be permanently erased",
            },
            {
              icon: "👥",
              title: "Removed from groups",
              desc: "You will be removed from all WhatsApp groups you are part of",
            },
            {
              icon: "☁️",
              title: "Backup deleted",
              desc: "Your Google Drive backup will be permanently deleted",
            },
            {
              icon: "🔒",
              title: "Cannot be undone",
              desc: "This action is permanent and cannot be reversed",
            },
          ].map((item, i) => (
            <Box key={i}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 2,
                  py: 1.5,
                }}
              >
                <Typography sx={{ fontSize: 24, lineHeight: 1 }}>
                  {item.icon}
                </Typography>
                <Box>
                  <Typography
                    variant="subtitle2"
                    sx={{ color: "text.primary", fontWeight: 600, mb: 0.25 }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary", lineHeight: 1.5 }}
                  >
                    {item.desc}
                  </Typography>
                </Box>
              </Box>
              {i < 3 && (
                <Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} />
              )}
            </Box>
          ))}
        </Paper>

        <Paper
          elevation={0}
          sx={{
            bgcolor: alpha("#FF4757", 0.06),
            borderRadius: 2,
            p: 2,
            border: "1px solid",
            borderColor: alpha("#FF4757", 0.15),
            display: "flex",
            gap: 1.5,
            alignItems: "flex-start",
          }}
        >
          <WarningAmberIcon
            sx={{ color: "error.light", fontSize: 18, mt: 0.25 }}
          />
          <Typography variant="caption" sx={{ color: "text.secondary", lineHeight: 1.6 }}>
            Your account will be deleted immediately. You will not be able to
            restore your account or your message history after deletion.
          </Typography>
        </Paper>
      </Box>

      <Box
        sx={{
          px: 3,
          pb: 4,
          pt: 2,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          bgcolor: "background.default",
        }}
      >
        <Button
          fullWidth
          variant="contained"
          onClick={() => setStep("feedback")}
          sx={{
            bgcolor: "#FF4757",
            color: "white",
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600,
            textTransform: "none",
            fontSize: "1rem",
            "&:hover": { bgcolor: "#E63946" },
            mb: 1.5,
          }}
        >
          Continue
        </Button>
        <Button
          fullWidth
          variant="text"
          onClick={() => setStep("main")}
          sx={{
            color: "text.secondary",
            py: 1.5,
            borderRadius: 2,
            textTransform: "none",
            fontSize: "1rem",
          }}
        >
          Go back
        </Button>
      </Box>
    </Box>
  );

  const renderFeedbackScreen = () => (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100dvh",
        bgcolor: "background.default",
      }}
    >
      <AppBar
        position="static"
        elevation={0}
        sx={{ bgcolor: "#1F2C34", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => setStep("explainer")}
            sx={{ mr: 1 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 500 }}>
            Delete account
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflowY: "auto", pb: 2 }}>
        {/* Top decoration */}
        <Box
          sx={{
            height: 120,
            background:
              "linear-gradient(180deg, rgba(255,71,87,0.15) 0%, transparent 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              bgcolor: alpha("#FF4757", 0.15),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid",
              borderColor: alpha("#FF4757", 0.3),
            }}
          >
            <DeleteOutlineIcon sx={{ fontSize: 32, color: "error.light" }} />
          </Box>
        </Box>

        <Box sx={{ px: 3 }}>
          <Typography
            variant="h6"
            sx={{ fontWeight: 600, mb: 0.5, color: "text.primary" }}
          >
            Why are you leaving?
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", mb: 3, lineHeight: 1.6 }}
          >
            Your feedback helps us improve WhatsApp for everyone.
          </Typography>

          {/* Reason Selector */}
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", mb: 0.5, display: "block" }}
          >
            Reason for leaving
          </Typography>
          <Box
            onClick={(e) => setReasonMenuAnchor(e.currentTarget as HTMLElement)}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 2,
              py: 1.5,
              bgcolor: "background.paper",
              borderRadius: 2,
              border: "1px solid rgba(255,255,255,0.12)",
              cursor: "pointer",
              mb: 3,
              minHeight: 52,
              "&:hover": { borderColor: "rgba(255,255,255,0.25)" },
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: selectedReason ? "text.primary" : "text.disabled",
              }}
            >
              {selectedReason || "Select a reason (optional)"}
            </Typography>
            <KeyboardArrowDownIcon
              sx={{
                color: "text.secondary",
                fontSize: 20,
                transform: reasonMenuAnchor ? "rotate(180deg)" : "none",
                transition: "transform 0.2s",
              }}
            />
          </Box>

          <Menu
            anchorEl={reasonMenuAnchor}
            open={Boolean(reasonMenuAnchor)}
            onClose={() => setReasonMenuAnchor(null)}
            PaperProps={{
              sx: {
                bgcolor: "#2A3942",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 2,
                width: "calc(100vw - 48px)",
                maxHeight: 320,
              },
            }}
            transformOrigin={{ horizontal: "left", vertical: "top" }}
            anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
          >
            {DELETION_REASONS.map((reason) => (
              <MenuItem
                key={reason}
                onClick={() => {
                  setSelectedReason(reason);
                  setReasonMenuAnchor(null);
                }}
                sx={{
                  color: "text.primary",
                  py: 1.5,
                  px: 2,
                  fontSize: "0.9rem",
                  bgcolor:
                    selectedReason === reason
                      ? alpha("#00A884", 0.1)
                      : "transparent",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.06)" },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  {reason}
                  {selectedReason === reason && (
                    <CheckCircleOutlineIcon
                      sx={{ fontSize: 18, color: "#00A884" }}
                    />
                  )}
                </Box>
              </MenuItem>
            ))}
          </Menu>

          {/* Comments Input */}
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", mb: 0.5, display: "block" }}
          >
            Additional comments
          </Typography>
          <TextField
            fullWidth
            multiline
            minRows={3}
            maxRows={6}
            placeholder={
              selectedReason === "Other"
                ? "Tell us more (optional)"
                : "Add comments (optional)"
            }
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            variant="outlined"
            sx={{
              mb: 3,
              "& .MuiOutlinedInput-root": {
                bgcolor: "background.paper",
                borderRadius: 2,
                color: "text.primary",
                fontSize: "0.9rem",
                "& fieldset": {
                  borderColor: "rgba(255,255,255,0.12)",
                },
                "&:hover fieldset": {
                  borderColor: "rgba(255,255,255,0.25)",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#00A884",
                },
              },
              "& .MuiInputBase-input::placeholder": {
                color: "text.disabled",
                opacity: 1,
              },
            }}
          />

          {/* Account info reminder */}
          <Paper
            elevation={0}
            sx={{
              bgcolor: alpha("#FF4757", 0.06),
              borderRadius: 2,
              p: 2,
              border: "1px solid",
              borderColor: alpha("#FF4757", 0.12),
              mb: 3,
            }}
          >
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", display: "block", mb: 0.5 }}
            >
              Deleting account for
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.primary", fontWeight: 600 }}
            >
              {PHONE_NUMBER}
            </Typography>
          </Paper>
        </Box>
      </Box>

      <Box
        sx={{
          px: 3,
          pb: 4,
          pt: 2,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          bgcolor: "background.default",
        }}
      >
        <Button
          fullWidth
          variant="contained"
          startIcon={<DeleteOutlineIcon />}
          onClick={handleFeedbackDelete}
          sx={{
            bgcolor: "#FF4757",
            color: "white",
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600,
            textTransform: "none",
            fontSize: "1rem",
            "&:hover": { bgcolor: "#E63946" },
            mb: 1.5,
          }}
        >
          Delete my account
        </Button>
        <Button
          fullWidth
          variant="text"
          onClick={() => setStep("explainer")}
          sx={{
            color: "text.secondary",
            py: 1.5,
            borderRadius: 2,
            textTransform: "none",
            fontSize: "1rem",
          }}
        >
          Cancel
        </Button>
      </Box>

      {/* Progress Dialog */}
      <Dialog
        open={showProgress}
        PaperProps={{
          sx: {
            bgcolor: "background.paper",
            borderRadius: 3,
            p: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            minWidth: 200,
          },
        }}
      >
        <CircularProgress size={48} sx={{ color: "#00A884" }} />
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Deleting your account...
        </Typography>
      </Dialog>
    </Box>
  );

  const renderRemoveAccountScreen = () => (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100dvh",
        bgcolor: "background.default",
      }}
    >
      <AppBar
        position="static"
        elevation={0}
        sx={{ bgcolor: "#1F2C34", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => setStep("main")}
            sx={{ mr: 1 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 500 }}>
            Remove account
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflowY: "auto", px: 3, pt: 3, pb: 3 }}>
        {/* Account Being Removed */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            bgcolor: "background.paper",
            borderRadius: 2,
            p: 2,
            mb: 3,
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <img
            src="https://picsum.photos/56/56?random=15"
            alt="Account"
            style={{ width: 56, height: 56, borderRadius: "50%" }}
          />
          <Box>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "text.primary" }}
            >
              James Wilson
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {REMOVAL_PHONE}
            </Typography>
          </Box>
        </Box>

        {/* Warning */}
        <Paper
          elevation={0}
          sx={{
            bgcolor: alpha("#FF4757", 0.08),
            border: "1px solid",
            borderColor: alpha("#FF4757", 0.2),
            borderRadius: 2,
            p: 2,
            mb: 3,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <WarningAmberIcon sx={{ color: "error.light", fontSize: 20 }} />
            <Typography
              variant="subtitle2"
              sx={{ color: "error.light", fontWeight: 600 }}
            >
              Removing this account will:
            </Typography>
          </Box>
          {REMOVE_BULLETS.map((bullet, i) => (
            <BulletItem key={i} text={bullet} />
          ))}
        </Paper>

        {/* Backup Info */}
        <Paper
          elevation={0}
          sx={{
            bgcolor: "background.paper",
            borderRadius: 2,
            p: 2,
            border: "1px solid rgba(255,255,255,0.08)",
            mb: 3,
          }}
        >
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", mb: 1, display: "block" }}
          >
            Google Drive backup
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 0.5,
            }}
          >
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Last backup
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.primary", fontWeight: 500 }}
            >
              Yesterday, 8:30 PM
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Backup size
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.primary", fontWeight: 500 }}
            >
              856 MB
            </Typography>
          </Box>
        </Paper>
      </Box>

      <Box
        sx={{
          px: 3,
          pb: 4,
          pt: 2,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          bgcolor: "background.default",
        }}
      >
        <Button
          fullWidth
          variant="contained"
          onClick={() => {
            setShowProgress(true);
            setTimeout(() => {
              setShowProgress(false);
              setStep("main");
            }, 2000);
          }}
          sx={{
            bgcolor: "#00A884",
            color: "white",
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600,
            textTransform: "none",
            fontSize: "1rem",
            "&:hover": { bgcolor: "#008f6f" },
            mb: 1.5,
          }}
        >
          Back up and remove
        </Button>
        <Button
          fullWidth
          variant="outlined"
          onClick={() => setShowRemoveConfirm(true)}
          sx={{
            borderColor: alpha("#FF4757", 0.5),
            color: "error.light",
            py: 1.5,
            borderRadius: 2,
            textTransform: "none",
            fontSize: "1rem",
            "&:hover": {
              borderColor: "#FF4757",
              bgcolor: alpha("#FF4757", 0.05),
            },
            mb: 1.5,
          }}
        >
          Remove account
        </Button>
        <Button
          fullWidth
          variant="text"
          onClick={() => setStep("main")}
          sx={{
            color: "text.secondary",
            py: 1.5,
            borderRadius: 2,
            textTransform: "none",
            fontSize: "1rem",
          }}
        >
          Cancel
        </Button>
      </Box>

      {/* Confirmation Dialog */}
      <Dialog
        open={showRemoveConfirm}
        onClose={() => setShowRemoveConfirm(false)}
        PaperProps={{
          sx: { bgcolor: "background.paper", borderRadius: 3, mx: 3 },
        }}
      >
        <DialogTitle sx={{ color: "text.primary", pb: 1 }}>
          Remove {REMOVAL_PHONE}?
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Your message history and backup for this account will be permanently
            deleted from this device.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={() => setShowRemoveConfirm(false)}
            sx={{ color: "text.secondary", textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              setShowRemoveConfirm(false);
              setShowProgress(true);
              setTimeout(() => {
                setShowProgress(false);
                setStep("main");
              }, 1800);
            }}
            sx={{ color: "error.light", textTransform: "none", fontWeight: 600 }}
          >
            Remove
          </Button>
        </DialogActions>
      </Dialog>

      {/* Progress Dialog */}
      <Dialog
        open={showProgress}
        PaperProps={{
          sx: {
            bgcolor: "background.paper",
            borderRadius: 3,
            p: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            minWidth: 200,
          },
        }}
      >
        <CircularProgress size={48} sx={{ color: "#00A884" }} />
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Removing account...
        </Typography>
      </Dialog>
    </Box>
  );

  if (step === "explainer") return renderExplainerScreen();
  if (step === "feedback") return renderFeedbackScreen();
  if (step === "removing_account") return renderRemoveAccountScreen();

  return renderMainScreen();
}

interface AccountLinkingContentProps {
  onClose: () => void;
}

function AccountLinkingContent({ onClose }: AccountLinkingContentProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100dvh",
        bgcolor: "background.default",
      }}
    >
      <AppBar
        position="static"
        elevation={0}
        sx={{ bgcolor: "transparent" }}
      >
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          px: 3,
          pt: 2,
          pb: 4,
        }}
      >
        {/* Profile images */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0,
            mb: 4,
            position: "relative",
          }}
        >
          {/* WhatsApp icon */}
          <Box
            sx={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              bgcolor: "#25D366",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "3px solid",
              borderColor: "background.default",
              zIndex: 2,
            }}
          >
            <Typography sx={{ fontSize: 32 }}>💬</Typography>
          </Box>
          {/* Link icon */}
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              bgcolor: "background.paper",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 3,
              mx: -1,
              border: "2px solid",
              borderColor: "background.default",
            }}
          >
            <LinkIcon sx={{ fontSize: 16, color: "text.secondary" }} />
          </Box>
          {/* Instagram profile */}
          <Box
            sx={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              border: "3px solid",
              borderColor: "background.default",
              overflow: "hidden",
              zIndex: 2,
            }}
          >
            <img
              src="https://picsum.photos/72/72?random=77"
              alt="Instagram profile"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Box>
        </Box>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            textAlign: "center",
            mb: 1.5,
            color: "text.primary",
          }}
        >
          Connect your Instagram account
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 3,
          }}
        >
          <img
            src="https://picsum.photos/32/32?random=77"
            alt="Avatar"
            style={{ width: 32, height: 32, borderRadius: "50%" }}
          />
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            maria.santos
          </Typography>
        </Box>

        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            color: "text.secondary",
            lineHeight: 1.8,
            mb: 2,
          }}
        >
          Connect your Instagram to chat with your friends across apps. To
          continue,{" "}
          <Box
            component="span"
            sx={{ color: "#00A884", cursor: "pointer" }}
            onClick={() => {}}
          >
            log in
          </Box>{" "}
          to your Instagram account.
        </Typography>

        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            color: "text.secondary",
            lineHeight: 1.8,
            mb: 4,
          }}
        >
          By connecting, you agree to our{" "}
          <Box
            component="span"
            sx={{ color: "#00A884", cursor: "pointer" }}
            onClick={() => {}}
          >
            Privacy Policy
          </Box>
          .{" "}
          <Box
            component="span"
            sx={{ color: "#00A884", cursor: "pointer" }}
            onClick={() => {}}
          >
            Learn more
          </Box>
        </Typography>

        <Box sx={{ width: "100%", mt: "auto" }}>
          <Button
            fullWidth
            variant="contained"
            onClick={onClose}
            sx={{
              bgcolor: "#00A884",
              color: "white",
              py: 1.5,
              borderRadius: 2,
              fontWeight: 600,
              textTransform: "none",
              fontSize: "1rem",
              "&:hover": { bgcolor: "#008f6f" },
              mb: 1.5,
            }}
          >
            Continue
          </Button>
          <Button
            fullWidth
            variant="text"
            onClick={onClose}
            sx={{
              color: "text.secondary",
              py: 1.5,
              borderRadius: 2,
              textTransform: "none",
              fontSize: "1rem",
            }}
          >
            Not now
          </Button>
        </Box>
      </Box>
    </Box>
  );
}