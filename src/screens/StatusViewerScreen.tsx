import { useState, useEffect, useRef, useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import LinearProgress from "@mui/material/LinearProgress";
import CloseIcon from "@mui/icons-material/Close";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import SendIcon from "@mui/icons-material/Send";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import ShareIcon from "@mui/icons-material/Share";
import VisibilityIcon from "@mui/icons-material/Visibility";
import StarIcon from "@mui/icons-material/Star";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import { alpha } from "@mui/material/styles";

const STATUSES = [
  {
    id: "s1",
    sender: "Sarah Johnson",
    avatar: "https://picsum.photos/seed/sarah/100/100",
    time: "Today at 9:42 AM",
    timeRelative: "2 hours ago",
    image: "https://picsum.photos/seed/sunset1/400/800",
    caption: "Golden hour 🌅 #blessed",
    isCloseFriends: true,
    isOwn: false,
    viewCount: 0,
  },
  {
    id: "s2",
    sender: "Sarah Johnson",
    avatar: "https://picsum.photos/seed/sarah/100/100",
    time: "Today at 10:15 AM",
    timeRelative: "1 hour ago",
    image: "https://picsum.photos/seed/beach2/400/800",
    caption: "Morning vibes ☀️",
    isCloseFriends: false,
    isOwn: false,
    viewCount: 0,
  },
  {
    id: "s3",
    sender: "Sarah Johnson",
    avatar: "https://picsum.photos/seed/sarah/100/100",
    time: "Today at 11:00 AM",
    timeRelative: "45 min ago",
    image: "https://picsum.photos/seed/city3/400/800",
    caption: "",
    isCloseFriends: false,
    isOwn: false,
    viewCount: 0,
  },
  {
    id: "s4",
    sender: "Sarah Johnson",
    avatar: "https://picsum.photos/seed/sarah/100/100",
    time: "Today at 11:30 AM",
    timeRelative: "15 min ago",
    image: "https://picsum.photos/seed/nature4/400/800",
    caption: "Exploring the world 🌍",
    isCloseFriends: false,
    isOwn: false,
    viewCount: 0,
  },
];

const MY_STATUSES = [
  {
    id: "my1",
    sender: "You",
    avatar: "https://picsum.photos/seed/me/100/100",
    time: "Today at 8:00 AM",
    timeRelative: "3 hours ago",
    image: "https://picsum.photos/seed/mystat1/400/800",
    caption: "Good morning! ☕",
    isCloseFriends: false,
    isOwn: true,
    viewCount: 14,
  },
];

const REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];

const DURATION = 5000;

export default function StatusViewerScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [showReactions, setShowReactions] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [showViewers, setShowViewers] = useState(false);
  const [showCloseFriends, setShowCloseFriends] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showReplyField, setShowReplyField] = useState(false);
  const [sentReaction, setSentReaction] = useState("");
  const [isAllDone, setIsAllDone] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef(0);

  // Determine which set of statuses to show (use my statuses if showing own)
  const statuses = STATUSES;
  const currentStatus = statuses[currentIndex];

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    if (paused) return;
    intervalRef.current = setInterval(() => {
      progressRef.current += 100 / (DURATION / 50);
      setProgress(Math.min(progressRef.current, 100));
      if (progressRef.current >= 100) {
        clearTimer();
        progressRef.current = 0;
        setProgress(0);
        setCurrentIndex((prev) => {
          if (prev < statuses.length - 1) {
            return prev + 1;
          } else {
            setIsAllDone(true);
            return prev;
          }
        });
      }
    }, 50);
  }, [paused, clearTimer, statuses.length]);

  useEffect(() => {
    progressRef.current = 0;
    setProgress(0);
    setIsAllDone(false);
    startTimer();
    return clearTimer;
  }, [currentIndex, startTimer, clearTimer]);

  useEffect(() => {
    if (paused) {
      clearTimer();
    } else {
      startTimer();
    }
  }, [paused, startTimer, clearTimer]);

  const handleTapLeft = () => {
    if (currentIndex > 0) {
      progressRef.current = 0;
      setProgress(0);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleTapRight = () => {
    if (currentIndex < statuses.length - 1) {
      progressRef.current = 0;
      setProgress(0);
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsAllDone(true);
    }
  };

  const handleReply = () => {
    if (replyText.trim()) {
      navigate("ConversationScreen");
    }
  };

  const handleReaction = (emoji: string) => {
    setSentReaction(emoji);
    setShowReactions(false);
    setTimeout(() => setSentReaction(""), 2000);
  };

  if (isAllDone) {
    return (
      <Box
        sx={{
          width: "100%",
          height: "100dvh",
          bgcolor: "#000",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Progress bars — all filled */}
        <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, p: 1, display: "flex", gap: 0.5, zIndex: 10 }}>
          {statuses.map((_, i) => (
            <Box key={i} sx={{ flex: 1, height: 3, bgcolor: "rgba(255,255,255,0.9)", borderRadius: 2 }} />
          ))}
        </Box>
        <Avatar
          src={currentStatus.avatar}
          sx={{ width: 80, height: 80, mb: 2, border: "3px solid #25D366" }}
        />
        <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 18, mb: 1 }}>
          {currentStatus.sender}
        </Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14, mb: 4, textAlign: "center", px: 4 }}>
          {"You've seen all of " + currentStatus.sender + "'s updates"}
        </Typography>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant="outlined"
            onClick={() => navigate("StatusFeedScreen")}
            sx={{ color: "#fff", borderColor: "rgba(255,255,255,0.4)", borderRadius: 6, px: 3 }}
          >
            Back to Status
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate("StatusFeedScreen")}
            sx={{ bgcolor: "#25D366", borderRadius: 6, px: 3, "&:hover": { bgcolor: "#128C7E" } }}
          >
            Next
          </Button>
        </Box>
        <IconButton
          onClick={() => navigate("StatusFeedScreen")}
          sx={{ position: "absolute", top: 16, right: 16, color: "#fff" }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        height: "100dvh",
        bgcolor: "#000",
        position: "relative",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      {/* Background media */}
      <Box
        component="img"
        src={currentStatus.image}
        alt="status"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Dark gradient overlays */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 25%, transparent 65%, rgba(0,0,0,0.7) 100%)",
          zIndex: 1,
        }}
      />

      {/* Tap zones */}
      <Box sx={{ position: "absolute", inset: 0, zIndex: 2, display: "flex" }}>
        <Box
          sx={{ flex: 1, height: "100%" }}
          onPointerDown={() => setPaused(true)}
          onPointerUp={() => { setPaused(false); handleTapLeft(); }}
          onPointerLeave={() => setPaused(false)}
        />
        <Box
          sx={{ flex: 1, height: "100%" }}
          onPointerDown={() => setPaused(true)}
          onPointerUp={() => { setPaused(false); handleTapRight(); }}
          onPointerLeave={() => setPaused(false)}
        />
      </Box>

      {/* TOP: Progress bars */}
      <Box sx={{ position: "absolute", top: 12, left: 12, right: 12, display: "flex", gap: 0.5, zIndex: 10 }}>
        {statuses.map((_, i) => (
          <Box key={i} sx={{ flex: 1, height: 3, bgcolor: "rgba(255,255,255,0.3)", borderRadius: 2, overflow: "hidden" }}>
            <Box
              sx={{
                height: "100%",
                bgcolor: "#fff",
                borderRadius: 2,
                width:
                  i < currentIndex
                    ? "100%"
                    : i === currentIndex
                    ? `${progress}%`
                    : "0%",
                transition: i === currentIndex ? "none" : undefined,
              }}
            />
          </Box>
        ))}
      </Box>

      {/* TOP: Sender info */}
      <Box
        sx={{
          position: "absolute",
          top: 28,
          left: 12,
          right: 12,
          display: "flex",
          alignItems: "center",
          gap: 1,
          zIndex: 10,
          pt: 1,
        }}
      >
        <Avatar
          src={currentStatus.avatar}
          sx={{ width: 36, height: 36, cursor: "pointer", border: "2px solid #25D366" }}
          onClick={() => navigate("ContactDetailScreen")}
        />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            sx={{ color: "#fff", fontWeight: 700, fontSize: 14, lineHeight: 1.2, cursor: "pointer" }}
            onClick={() => navigate("ContactDetailScreen")}
            noWrap
          >
            {currentStatus.sender}
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.75)", fontSize: 12 }}>
            {currentStatus.timeRelative}
          </Typography>
        </Box>
        {currentStatus.isCloseFriends && (
          <Chip
            icon={<StarIcon sx={{ fontSize: 14, color: "#FFD700 !important" }} />}
            label="Close Friends"
            size="small"
            onClick={() => setShowCloseFriends(true)}
            sx={{
              bgcolor: "rgba(255,215,0,0.2)",
              color: "#FFD700",
              border: "1px solid rgba(255,215,0,0.5)",
              fontSize: 11,
              height: 24,
              cursor: "pointer",
              zIndex: 11,
            }}
          />
        )}
        <IconButton
          size="small"
          onClick={() => setMuted(!muted)}
          sx={{ color: "#fff", zIndex: 11 }}
        >
          {muted ? <VolumeOffIcon fontSize="small" /> : <VolumeUpIcon fontSize="small" />}
        </IconButton>
        <IconButton
          size="small"
          onClick={(e) => { setMenuAnchor(e.currentTarget); setShowMenu(true); }}
          sx={{ color: "#fff", zIndex: 11 }}
        >
          <MoreVertIcon fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          onClick={() => navigate("StatusFeedScreen")}
          sx={{ color: "#fff", zIndex: 11 }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Caption */}
      {currentStatus.caption && (
        <Box
          sx={{
            position: "absolute",
            bottom: showReplyField ? 120 : 80,
            left: 16,
            right: 16,
            zIndex: 10,
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              color: "#fff",
              fontSize: currentStatus.caption.length > 60 ? 14 : 18,
              fontWeight: 600,
              textShadow: "0 1px 4px rgba(0,0,0,0.8)",
              lineHeight: 1.4,
            }}
          >
            {currentStatus.caption}
          </Typography>
        </Box>
      )}

      {/* Reaction sent feedback */}
      {sentReaction && (
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            fontSize: 60,
            zIndex: 20,
            animation: "fadeout 2s forwards",
            "@keyframes fadeout": { "0%": { opacity: 1 }, "80%": { opacity: 1 }, "100%": { opacity: 0 } },
          }}
        >
          {sentReaction}
        </Box>
      )}

      {/* BOTTOM: Reply bar */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          px: 2,
          pb: 3,
          pt: 1,
        }}
      >
        {currentStatus.isOwn ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                bgcolor: "rgba(0,0,0,0.5)",
                borderRadius: 4,
                px: 2,
                py: 1,
                cursor: "pointer",
              }}
              onClick={() => setShowViewers(true)}
            >
              <VisibilityIcon sx={{ color: "#fff", fontSize: 18 }} />
              <Typography sx={{ color: "#fff", fontSize: 14 }}>
                {currentStatus.viewCount}
              </Typography>
            </Box>
            <Box sx={{ flex: 1 }} />
            <IconButton
              sx={{ color: "#fff" }}
              onClick={() => navigate("ConversationScreen")}
            >
              <ShareIcon />
            </IconButton>
          </Box>
        ) : (
          <Box>
            {/* Reaction tray */}
            {showReactions && (
              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  mb: 1.5,
                  justifyContent: "center",
                  bgcolor: "rgba(30,30,30,0.9)",
                  borderRadius: 6,
                  px: 2,
                  py: 1,
                }}
              >
                {REACTIONS.map((emoji) => (
                  <Box
                    key={emoji}
                    onClick={() => handleReaction(emoji)}
                    sx={{ fontSize: 28, cursor: "pointer", transition: "transform 0.1s", "&:active": { transform: "scale(1.3)" } }}
                  >
                    {emoji}
                  </Box>
                ))}
              </Box>
            )}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  flex: 1,
                  bgcolor: "rgba(255,255,255,0.15)",
                  borderRadius: 6,
                  border: "1px solid rgba(255,255,255,0.3)",
                  display: "flex",
                  alignItems: "center",
                  px: 2,
                  py: 1,
                  minHeight: 44,
                  cursor: "text",
                }}
                onClick={() => { setShowReplyField(true); setPaused(true); }}
              >
                {showReplyField ? (
                  <TextField
                    variant="standard"
                    placeholder="Reply..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    onBlur={() => { setShowReplyField(false); setPaused(false); }}
                    autoFocus
                    fullWidth
                    InputProps={{ disableUnderline: true, sx: { color: "#fff", fontSize: 14 } }}
                    sx={{ "& input::placeholder": { color: "rgba(255,255,255,0.6)" } }}
                  />
                ) : (
                  <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 14 }}>
                    Reply to {currentStatus.sender}...
                  </Typography>
                )}
              </Box>
              {showReplyField && replyText.trim() && (
                <IconButton sx={{ color: "#25D366" }} onClick={handleReply}>
                  <SendIcon />
                </IconButton>
              )}
              <IconButton
                sx={{ color: "#fff" }}
                onClick={() => { setShowReactions(!showReactions); setPaused(true); }}
              >
                <EmojiEmotionsIcon />
              </IconButton>
              <IconButton sx={{ color: "#fff" }} onClick={() => navigate("ConversationScreen")}>
                <ShareIcon />
              </IconButton>
            </Box>
          </Box>
        )}
      </Box>

      {/* Overflow menu */}
      <Menu
        open={showMenu}
        anchorEl={menuAnchor}
        onClose={() => setShowMenu(false)}
        PaperProps={{ sx: { bgcolor: "#1e1e1e", color: "#fff" } }}
      >
        <MenuItem onClick={() => setShowMenu(false)}>Mute Sarah Johnson</MenuItem>
        <MenuItem onClick={() => setShowMenu(false)}>Forward</MenuItem>
        <MenuItem onClick={() => setShowMenu(false)}>Save to gallery</MenuItem>
        <MenuItem onClick={() => setShowMenu(false)}>Report</MenuItem>
        {currentStatus.isOwn && (
          <MenuItem onClick={() => { setShowMenu(false); setShowDeleteDialog(true); }} sx={{ color: "#f44336" }}>
            Delete
          </MenuItem>
        )}
      </Menu>

      {/* Delete confirmation */}
      <Dialog
        open={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        PaperProps={{ sx: { bgcolor: "#1e1e1e", color: "#fff", borderRadius: 3 } }}
      >
        <DialogTitle>Delete this status?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setShowDeleteDialog(false)} sx={{ color: "rgba(255,255,255,0.7)" }}>
            Cancel
          </Button>
          <Button
            onClick={() => { setShowDeleteDialog(false); navigate("StatusFeedScreen"); }}
            sx={{ color: "#f44336" }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Status Viewers Sheet */}
      {showViewers && (
        <StatusViewersSheet onClose={() => setShowViewers(false)} navigate={navigate} />
      )}

      {/* Close Friends Sheet */}
      {showCloseFriends && (
        <CloseFriendsSheet onClose={() => setShowCloseFriends(false)} />
      )}
    </Box>
  );
}

// Status Viewers Bottom Sheet
function StatusViewersSheet({ onClose, navigate }: { onClose: () => void; navigate: (screen: string) => void }) {
  const viewers = [
    { id: 1, name: "Alex Kim", time: "2 min ago", reaction: "❤️", avatar: "https://picsum.photos/seed/alex/100/100" },
    { id: 2, name: "Mom", time: "15 min ago", reaction: "", avatar: "https://picsum.photos/seed/mom/100/100" },
    { id: 3, name: "David Patel", time: "1 hour ago", reaction: "😂", avatar: "https://picsum.photos/seed/david/100/100" },
    { id: 4, name: "Emma Williams", time: "1 hour ago", reaction: "", avatar: "https://picsum.photos/seed/emma/100/100" },
    { id: 5, name: "James Carter", time: "2 hours ago", reaction: "👍", avatar: "https://picsum.photos/seed/james/100/100" },
    { id: 6, name: "Sofia Nguyen", time: "2 hours ago", reaction: "", avatar: "https://picsum.photos/seed/sofia/100/100" },
    { id: 7, name: "Ryan Thompson", time: "3 hours ago", reaction: "🙏", avatar: "https://picsum.photos/seed/ryan/100/100" },
    { id: 8, name: "Priya Sharma", time: "3 hours ago", reaction: "", avatar: "https://picsum.photos/seed/priya/100/100" },
    { id: 9, name: "Lucas Oliveira", time: "4 hours ago", reaction: "😮", avatar: "https://picsum.photos/seed/lucas/100/100" },
    { id: 10, name: "Aisha Johnson", time: "4 hours ago", reaction: "", avatar: "https://picsum.photos/seed/aisha/100/100" },
    { id: 11, name: "Carlos Mendez", time: "5 hours ago", reaction: "❤️", avatar: "https://picsum.photos/seed/carlos/100/100" },
    { id: 12, name: "Nadia Chen", time: "5 hours ago", reaction: "", avatar: "https://picsum.photos/seed/nadia/100/100" },
    { id: 13, name: "Omar Hassan", time: "6 hours ago", reaction: "😂", avatar: "https://picsum.photos/seed/omar/100/100" },
    { id: 14, name: "Isabella Park", time: "7 hours ago", reaction: "", avatar: "https://picsum.photos/seed/isabella/100/100" },
  ];

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        zIndex: 30,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
      onClick={onClose}
    >
      <Box
        sx={{
          bgcolor: "#1a1a1a",
          borderRadius: "16px 16px 0 0",
          maxHeight: "70dvh",
          display: "flex",
          flexDirection: "column",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle */}
        <Box sx={{ display: "flex", justifyContent: "center", pt: 1.5, pb: 0.5 }}>
          <Box sx={{ width: 36, height: 4, bgcolor: "rgba(255,255,255,0.3)", borderRadius: 2 }} />
        </Box>

        {/* Header */}
        <Box sx={{ display: "flex", alignItems: "center", px: 2, pb: 1.5, pt: 0.5 }}>
          <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 17, flex: 1 }}>
            Viewed by {viewers.length}
          </Typography>
          <IconButton
            size="small"
            onClick={() => setShowDeleteConfirm(true)}
            sx={{ color: "rgba(255,255,255,0.6)" }}
          >
            <Box component="span" sx={{ fontSize: 20 }}>🗑️</Box>
          </IconButton>
        </Box>

        {/* Viewers list */}
        <Box sx={{ overflowY: "auto", flex: 1 }}>
          {viewers.map((viewer) => (
            <Box
              key={viewer.id}
              sx={{
                display: "flex",
                alignItems: "center",
                px: 2,
                py: 1.2,
                cursor: "pointer",
                "&:active": { bgcolor: "rgba(255,255,255,0.05)" },
              }}
              onClick={() => navigate("ConversationScreen")}
            >
              <Avatar src={viewer.avatar} sx={{ width: 44, height: 44, mr: 2 }} />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ color: "#fff", fontSize: 15, fontWeight: 500 }} noWrap>
                  {viewer.name}
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>
                  {viewer.time}
                </Typography>
              </Box>
              {viewer.reaction && (
                <Typography sx={{ fontSize: 22 }}>{viewer.reaction}</Typography>
              )}
            </Box>
          ))}
        </Box>

        {/* Delete button */}
        <Box sx={{ p: 2, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <Button
            fullWidth
            onClick={() => setShowDeleteConfirm(true)}
            sx={{ color: "#f44336", fontSize: 15, py: 1 }}
          >
            Delete status
          </Button>
        </Box>
      </Box>

      {/* Delete confirmation */}
      <Dialog
        open={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        PaperProps={{ sx: { bgcolor: "#1e1e1e", color: "#fff", borderRadius: 3 } }}
      >
        <DialogTitle>Delete this status?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setShowDeleteConfirm(false)} sx={{ color: "rgba(255,255,255,0.7)" }}>
            Cancel
          </Button>
          <Button
            onClick={() => { setShowDeleteConfirm(false); onClose(); }}
            sx={{ color: "#f44336" }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

// Close Friends Bottom Sheet
function CloseFriendsSheet({ onClose }: { onClose: () => void }) {
  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        zIndex: 30,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        bgcolor: "rgba(0,0,0,0.5)",
      }}
      onClick={onClose}
    >
      <Box
        sx={{
          bgcolor: "#1a1a1a",
          borderRadius: "16px 16px 0 0",
          pb: 4,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle */}
        <Box sx={{ display: "flex", justifyContent: "center", pt: 1.5, pb: 2 }}>
          <Box sx={{ width: 36, height: 4, bgcolor: "rgba(255,255,255,0.3)", borderRadius: 2 }} />
        </Box>

        {/* Content */}
        <Box sx={{ textAlign: "center", px: 3, pb: 2 }}>
          <Typography sx={{ fontSize: 48, mb: 1.5 }}>⭐</Typography>
          <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 20, mb: 1 }}>
            Close Friends
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 14, mb: 3, lineHeight: 1.5 }}>
            This status was shared only with Maria's Close Friends list.
          </Typography>
          <Box
            sx={{
              bgcolor: "rgba(255,255,255,0.06)",
              borderRadius: 2,
              p: 2,
              mb: 3,
              textAlign: "left",
            }}
          >
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 12, mb: 0.5 }}>
              Shared by
            </Typography>
            <Typography sx={{ color: "#fff", fontSize: 15, fontWeight: 500 }}>
              Maria Gonzalez
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 12, mt: 1, mb: 0.5 }}>
              Audience
            </Typography>
            <Typography sx={{ color: "#FFD700", fontSize: 14, fontWeight: 500 }}>
              ⭐ Close Friends
            </Typography>
          </Box>
          <Button
            fullWidth
            variant="contained"
            onClick={onClose}
            sx={{
              bgcolor: "#25D366",
              borderRadius: 6,
              py: 1.5,
              fontSize: 15,
              fontWeight: 600,
              "&:hover": { bgcolor: "#128C7E" },
            }}
          >
            OK
          </Button>
        </Box>
      </Box>
    </Box>
  );
}