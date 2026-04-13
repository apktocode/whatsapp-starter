import { useState, useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import BackspaceIcon from "@mui/icons-material/Backspace";
import PhoneIcon from "@mui/icons-material/Phone";
import VideocamIcon from "@mui/icons-material/Videocam";
import MessageIcon from "@mui/icons-material/Message";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const DIALPAD_KEYS = [
  { primary: "1", secondary: "" },
  { primary: "2", secondary: "ABC" },
  { primary: "3", secondary: "DEF" },
  { primary: "4", secondary: "GHI" },
  { primary: "5", secondary: "JKL" },
  { primary: "6", secondary: "MNO" },
  { primary: "7", secondary: "PQRS" },
  { primary: "8", secondary: "TUV" },
  { primary: "9", secondary: "WXYZ" },
  { primary: "*", secondary: "" },
  { primary: "0", secondary: "+" },
  { primary: "#", secondary: "" },
];

const KNOWN_CONTACTS: Record<string, string> = {
  "14155550182": "Maria Garcia",
  "14085551234": "James Wilson",
  "12125559876": "Priya Sharma",
};

function formatNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (raw.startsWith("+")) {
    if (digits.length <= 1) return "+" + digits;
    if (digits.length <= 4) return "+" + digits[0] + " " + digits.slice(1);
    if (digits.length <= 7)
      return "+" + digits[0] + " " + digits.slice(1, 4) + " " + digits.slice(4);
    return (
      "+" +
      digits[0] +
      " " +
      digits.slice(1, 4) +
      " " +
      digits.slice(4, 7) +
      " " +
      digits.slice(7)
    );
  }
  return raw;
}

export default function DialerScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [number, setNumber] = useState("");
  const [contactName, setContactName] = useState<string | null>(null);
  const [isLooking, setIsLooking] = useState(false);
  const [lookupTimeout, setLookupTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [notOnWhatsAppDialog, setNotOnWhatsAppDialog] = useState(false);
  const [addContactDialog, setAddContactDialog] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [longPressMenu, setLongPressMenu] = useState<null | { x: number; y: number }>(null);

  const lookupNumber = useCallback(
    (raw: string) => {
      if (lookupTimeout) clearTimeout(lookupTimeout);
      if (!raw) {
        setContactName(null);
        setIsLooking(false);
        return;
      }
      setIsLooking(true);
      setContactName(null);
      const t = setTimeout(() => {
        const digits = raw.replace(/\D/g, "");
        const found = KNOWN_CONTACTS[digits] ?? null;
        setContactName(found);
        setIsLooking(false);
      }, 800);
      setLookupTimeout(t);
    },
    [lookupTimeout]
  );

  const handleKeyPress = (key: string) => {
    const next = number + key;
    setNumber(next);
    lookupNumber(next);
  };

  const handleLongPress0 = () => {
    const next = number + "+";
    setNumber(next);
    lookupNumber(next);
  };

  const handleBackspace = () => {
    const next = number.slice(0, -1);
    setNumber(next);
    lookupNumber(next);
  };

  const handleLongBackspace = () => {
    setNumber("");
    setContactName(null);
    setIsLooking(false);
  };

  const handleCall = () => {
    if (!number) return;
    const digits = number.replace(/\D/g, "");
    const found = KNOWN_CONTACTS[digits];
    if (!found && contactName === null && !isLooking) {
      setNotOnWhatsAppDialog(true);
      return;
    }
    navigate("CallsScreen");
  };

  const handleVideo = () => {
    if (!number) return;
    navigate("CallsScreen");
  };

  const handleMessage = () => {
    if (!number) return;
    navigate("ConversationScreen");
  };

  const handleNotOnWhatsAppDismiss = () => {
    setNotOnWhatsAppDialog(false);
    setNumber("");
    setContactName(null);
    setIsLooking(false);
  };

  const hasNumber = number.length > 0;

  let longPressTimer: ReturnType<typeof setTimeout> | null = null;

  const makeKeyHandlers = (key: string) => ({
    onPointerDown: (e: React.PointerEvent) => {
      if (key === "0") {
        longPressTimer = setTimeout(() => {
          handleLongPress0();
          longPressTimer = null;
        }, 600);
      }
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    onPointerUp: () => {
      if (longPressTimer) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
        handleKeyPress(key);
      }
    },
    onPointerCancel: () => {
      if (longPressTimer) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
      }
    },
  });

  let backspaceLongTimer: ReturnType<typeof setTimeout> | null = null;

  const backspaceHandlers = {
    onPointerDown: (e: React.PointerEvent) => {
      backspaceLongTimer = setTimeout(() => {
        handleLongBackspace();
        backspaceLongTimer = null;
      }, 600);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    onPointerUp: () => {
      if (backspaceLongTimer) {
        clearTimeout(backspaceLongTimer);
        backspaceLongTimer = null;
        handleBackspace();
      }
    },
    onPointerCancel: () => {
      if (backspaceLongTimer) {
        clearTimeout(backspaceLongTimer);
        backspaceLongTimer = null;
      }
    },
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        bgcolor: "#111B21",
        color: "#E9EDEF",
        overflow: "hidden",
      }}
    >
      {/* Toolbar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 1,
          pt: 1,
          minHeight: 56,
        }}
      >
        <IconButton
          onClick={() => navigate("CallsScreen")}
          sx={{ color: "#E9EDEF", minWidth: 44, minHeight: 44 }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Box sx={{ flex: 1 }} />
        {hasNumber && (
          <IconButton
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{ color: "#E9EDEF", minWidth: 44, minHeight: 44 }}
          >
            <MoreVertIcon />
          </IconButton>
        )}
      </Box>

      {/* Overflow Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        PaperProps={{
          sx: { bgcolor: "#1F2C33", color: "#E9EDEF" },
        }}
      >
        <MenuItem
          onClick={() => {
            setAnchorEl(null);
            setAddContactDialog(true);
          }}
          sx={{ color: "#E9EDEF" }}
        >
          Add to contacts
        </MenuItem>
      </Menu>

      {/* Number Display Area */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          pb: 2,
          px: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            justifyContent: "center",
            position: "relative",
            minHeight: 60,
          }}
        >
          <Typography
            onContextMenu={(e) => {
              e.preventDefault();
              if (hasNumber) {
                setLongPressMenu({ x: e.clientX, y: e.clientY });
              }
            }}
            sx={{
              fontSize: hasNumber ? 32 : 16,
              fontWeight: 300,
              letterSpacing: hasNumber ? 2 : 0,
              color: hasNumber ? "#E9EDEF" : alpha("#E9EDEF", 0.4),
              textAlign: "center",
              flex: 1,
              userSelect: "none",
              cursor: "default",
              transition: "font-size 0.15s",
            }}
          >
            {hasNumber ? formatNumber(number) : "Enter phone number"}
          </Typography>
          {hasNumber && (
            <IconButton
              {...backspaceHandlers}
              sx={{
                color: "#E9EDEF",
                minWidth: 44,
                minHeight: 44,
                position: "absolute",
                right: 0,
              }}
            >
              <BackspaceIcon />
            </IconButton>
          )}
        </Box>

        {/* Contact name / shimmer */}
        <Box sx={{ height: 24, display: "flex", alignItems: "center", mt: 0.5 }}>
          {isLooking && hasNumber && (
            <Box
              sx={{
                height: 14,
                width: 120,
                borderRadius: 1,
                background: `linear-gradient(90deg, ${alpha("#E9EDEF", 0.1)} 25%, ${alpha(
                  "#E9EDEF",
                  0.2
                )} 50%, ${alpha("#E9EDEF", 0.1)} 75%)`,
                backgroundSize: "200% 100%",
                animation: "shimmer 1.2s infinite",
                "@keyframes shimmer": {
                  "0%": { backgroundPosition: "200% 0" },
                  "100%": { backgroundPosition: "-200% 0" },
                },
              }}
            />
          )}
          {!isLooking && contactName && (
            <Typography sx={{ fontSize: 14, color: "#00A884", fontWeight: 500 }}>
              {contactName}
            </Typography>
          )}
        </Box>
      </Box>

      {/* Dialpad */}
      <Box
        sx={{
          px: 4,
          pb: 2,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 1,
        }}
      >
        {DIALPAD_KEYS.map((k) => {
          const handlers = makeKeyHandlers(k.primary);
          return (
            <Box
              key={k.primary}
              {...handlers}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 64,
                borderRadius: "50%",
                cursor: "pointer",
                userSelect: "none",
                bgcolor: "transparent",
                "&:active": {
                  bgcolor: alpha("#E9EDEF", 0.1),
                },
                transition: "background-color 0.1s",
              }}
            >
              <Typography
                sx={{
                  fontSize: 28,
                  fontWeight: 300,
                  color: "#E9EDEF",
                  lineHeight: 1.1,
                }}
              >
                {k.primary}
              </Typography>
              {k.secondary && (
                <Typography
                  sx={{
                    fontSize: 9,
                    letterSpacing: 1,
                    color: alpha("#E9EDEF", 0.6),
                    lineHeight: 1,
                    mt: 0.25,
                  }}
                >
                  {k.secondary}
                </Typography>
              )}
            </Box>
          );
        })}
      </Box>

      {/* Action Buttons */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          px: 6,
          pb: 4,
          pt: 1,
        }}
      >
        {/* Message */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0.5,
            opacity: hasNumber ? 1 : 0,
            transition: "opacity 0.2s, transform 0.2s",
            transform: hasNumber ? "scale(1)" : "scale(0.8)",
          }}
        >
          <IconButton
            onClick={handleMessage}
            disabled={!hasNumber}
            sx={{
              width: 56,
              height: 56,
              bgcolor: alpha("#E9EDEF", 0.12),
              color: "#E9EDEF",
              "&:hover": { bgcolor: alpha("#E9EDEF", 0.18) },
            }}
          >
            <MessageIcon />
          </IconButton>
          <Typography sx={{ fontSize: 11, color: alpha("#E9EDEF", 0.6) }}>Message</Typography>
        </Box>

        {/* Call */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0.5,
          }}
        >
          <IconButton
            onClick={handleCall}
            sx={{
              width: 72,
              height: 72,
              bgcolor: "#00A884",
              color: "#fff",
              opacity: hasNumber ? 1 : 0.4,
              transition: "opacity 0.2s, transform 0.15s",
              transform: hasNumber ? "scale(1)" : "scale(0.9)",
              "&:hover": { bgcolor: "#008f72" },
              "&:active": { transform: "scale(0.94)" },
            }}
          >
            <PhoneIcon sx={{ fontSize: 32 }} />
          </IconButton>
          <Typography sx={{ fontSize: 11, color: alpha("#E9EDEF", 0.6) }}>Call</Typography>
        </Box>

        {/* Video */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0.5,
            opacity: hasNumber ? 1 : 0,
            transition: "opacity 0.2s, transform 0.2s",
            transform: hasNumber ? "scale(1)" : "scale(0.8)",
          }}
        >
          <IconButton
            onClick={handleVideo}
            disabled={!hasNumber}
            sx={{
              width: 56,
              height: 56,
              bgcolor: alpha("#E9EDEF", 0.12),
              color: "#E9EDEF",
              "&:hover": { bgcolor: alpha("#E9EDEF", 0.18) },
            }}
          >
            <VideocamIcon />
          </IconButton>
          <Typography sx={{ fontSize: 11, color: alpha("#E9EDEF", 0.6) }}>Video</Typography>
        </Box>
      </Box>

      {/* Long-press context menu simulation */}
      <Menu
        open={Boolean(longPressMenu)}
        onClose={() => setLongPressMenu(null)}
        anchorReference="anchorPosition"
        anchorPosition={
          longPressMenu ? { top: longPressMenu.y, left: longPressMenu.x } : undefined
        }
        PaperProps={{ sx: { bgcolor: "#1F2C33", color: "#E9EDEF" } }}
      >
        {hasNumber && (
          <MenuItem
            onClick={() => {
              navigator.clipboard?.writeText(number).catch(() => {});
              setLongPressMenu(null);
            }}
            sx={{ color: "#E9EDEF" }}
          >
            Copy
          </MenuItem>
        )}
        <MenuItem
          onClick={async () => {
            try {
              const text = await navigator.clipboard.readText();
              if (text) {
                setNumber(text);
                lookupNumber(text);
              }
            } catch {}
            setLongPressMenu(null);
          }}
          sx={{ color: "#E9EDEF" }}
        >
          Paste
        </MenuItem>
      </Menu>

      {/* Not on WhatsApp dialog */}
      <Dialog
        open={notOnWhatsAppDialog}
        onClose={handleNotOnWhatsAppDismiss}
        PaperProps={{
          sx: { bgcolor: "#1F2C33", color: "#E9EDEF", borderRadius: 2, mx: 3 },
        }}
      >
        <DialogTitle sx={{ color: "#E9EDEF", fontWeight: 600 }}>Not on WhatsApp</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: alpha("#E9EDEF", 0.7), fontSize: 14 }}>
            {formatNumber(number)} is not on WhatsApp. You can invite them to join WhatsApp.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2 }}>
          <Button
            onClick={handleNotOnWhatsAppDismiss}
            sx={{ color: "#00A884", fontWeight: 600, textTransform: "none" }}
          >
            OK
          </Button>
          <Button
            onClick={handleNotOnWhatsAppDismiss}
            sx={{ color: "#00A884", fontWeight: 600, textTransform: "none" }}
          >
            Invite
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add to contacts dialog */}
      <Dialog
        open={addContactDialog}
        onClose={() => setAddContactDialog(false)}
        PaperProps={{
          sx: { bgcolor: "#1F2C33", color: "#E9EDEF", borderRadius: 2, mx: 3 },
        }}
      >
        <DialogTitle sx={{ color: "#E9EDEF", fontWeight: 600 }}>Add to contacts</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
            <Button
              variant="outlined"
              onClick={() => {
                setAddContactDialog(false);
                navigate("ContactsHubScreen");
              }}
              sx={{
                borderColor: "#00A884",
                color: "#00A884",
                textTransform: "none",
                py: 1.5,
                borderRadius: 2,
              }}
            >
              Create new contact
            </Button>
            <Button
              variant="outlined"
              onClick={() => {
                setAddContactDialog(false);
                navigate("ContactsHubScreen");
              }}
              sx={{
                borderColor: alpha("#E9EDEF", 0.3),
                color: "#E9EDEF",
                textTransform: "none",
                py: 1.5,
                borderRadius: 2,
              }}
            >
              Add to existing contact
            </Button>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2 }}>
          <Button
            onClick={() => setAddContactDialog(false)}
            sx={{ color: alpha("#E9EDEF", 0.6), textTransform: "none" }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}