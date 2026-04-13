import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Avatar from "@mui/material/Avatar";
import Checkbox from "@mui/material/Checkbox";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import CloseIcon from "@mui/icons-material/Close";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import DeleteIcon from "@mui/icons-material/Delete";
import ReplyIcon from "@mui/icons-material/Reply";
import ForwardIcon from "@mui/icons-material/Forward";
import InfoIcon from "@mui/icons-material/Info";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import AddReactionIcon from "@mui/icons-material/AddReaction";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import { alpha } from "@mui/material/styles";

const MESSAGES = [
  {
    id: "msg1",
    type: "received",
    sender: "Carlos Ruiz",
    avatar: "https://picsum.photos/seed/carlos/40/40",
    text: "Hey! Did you get the project files I sent?",
    time: "2:15 PM",
  },
  {
    id: "msg2",
    type: "sent",
    text: "Sure, I'll be there by 7",
    time: "2:18 PM",
    status: "read",
  },
  {
    id: "msg3",
    type: "sent",
    text: "Bring the documents too",
    time: "2:19 PM",
    status: "delivered",
  },
  {
    id: "msg4",
    type: "received",
    sender: "Carlos Ruiz",
    avatar: "https://picsum.photos/seed/carlos/40/40",
    text: "Sure! Also, can you pick up some coffee on the way?",
    time: "2:21 PM",
  },
  {
    id: "msg5",
    type: "sent",
    text: "Of course. Latte or espresso?",
    time: "2:23 PM",
    status: "read",
  },
  {
    id: "msg6",
    type: "received",
    sender: "Carlos Ruiz",
    avatar: "https://picsum.photos/seed/carlos/40/40",
    text: "Latte please 😊 Thanks!",
    time: "2:24 PM",
  },
];

const REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];

export default function MessageContextScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [selected, setSelected] = useState<string[]>(["msg2", "msg3"]);
  const [starred, setStarred] = useState<string[]>([]);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [reactionPicker, setReactionPicker] = useState<string | null>(null);
  const [reactions, setReactions] = useState<Record<string, string>>({});
  const [toast, setToast] = useState("");

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleStar = () => {
    selected.forEach((id) => {
      setStarred((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    });
    setToast("Message starred");
  };

  const handleCopy = () => {
    const texts = MESSAGES.filter((m) => selected.includes(m.id))
      .map((m) => m.text)
      .join("\n");
    navigator.clipboard?.writeText(texts).catch(() => {});
    setToast("Message copied");
    setSelected([]);
  };

  const handleReply = () => {
    navigate("ConversationScreen");
  };

  const handleForward = () => {
    navigate("ContactsHubScreen");
  };

  const handleInfo = () => {
    navigate("MessageInfoScreen");
  };

  const handleReaction = (msgId: string, emoji: string) => {
    setReactions((prev) => ({ ...prev, [msgId]: emoji }));
    setReactionPicker(null);
    setToast(`Reaction ${emoji} added`);
  };

  const exitSelection = () => {
    navigate("ConversationScreen");
  };

  const isSingleText =
    selected.length === 1 &&
    MESSAGES.find((m) => m.id === selected[0])?.text !== undefined;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        bgcolor: "#0b141a",
      }}
    >
      {/* Selection Action Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 0.5,
          py: 0.75,
          bgcolor: "#2a3942",
          gap: 1,
          flexShrink: 0,
        }}
      >
        <IconButton
          onClick={exitSelection}
          sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}
        >
          <CloseIcon />
        </IconButton>
        <Typography sx={{ color: "#e9edef", fontWeight: 600, fontSize: "1rem", flex: 1 }}>
          {selected.length} selected
        </Typography>

        <IconButton onClick={handleStar} sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}>
          {selected.every((id) => starred.includes(id)) && selected.length > 0 ? (
            <StarIcon sx={{ color: "#f0b429" }} />
          ) : (
            <StarBorderIcon />
          )}
        </IconButton>

        <IconButton
          onClick={() => setDeleteDialog(true)}
          sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}
          disabled={selected.length === 0}
        >
          <DeleteIcon />
        </IconButton>

        <IconButton
          onClick={handleForward}
          sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}
          disabled={selected.length === 0}
        >
          <ForwardIcon />
        </IconButton>

        {selected.length === 1 && (
          <IconButton onClick={handleInfo} sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}>
            <InfoIcon />
          </IconButton>
        )}

        <IconButton
          onClick={handleReply}
          sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}
          disabled={selected.length !== 1}
        >
          <ReplyIcon />
        </IconButton>

        {isSingleText && (
          <IconButton onClick={handleCopy} sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}>
            <ContentCopyIcon />
          </IconButton>
        )}

        <IconButton sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}>
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Reaction strip hint */}
      <Box
        sx={{
          bgcolor: alpha("#182229", 0.9),
          px: 2,
          py: 0.8,
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          flexShrink: 0,
        }}
      >
        {REACTIONS.map((emoji) => (
          <Box
            key={emoji}
            onClick={() => {
              if (selected.length === 1) {
                handleReaction(selected[0], emoji);
              }
            }}
            sx={{
              fontSize: "1.4rem",
              cursor: "pointer",
              px: 0.5,
              py: 0.3,
              borderRadius: 1,
              transition: "transform 0.15s",
              "&:active": { transform: "scale(1.3)" },
            }}
          >
            {emoji}
          </Box>
        ))}
        <Box sx={{ flex: 1 }} />
        <Typography sx={{ color: "#8696a0", fontSize: "0.7rem" }}>
          Tap a reaction to add
        </Typography>
      </Box>

      {/* Messages */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          px: 1,
          py: 1,
          bgcolor: "#0b141a",
        }}
      >
        {MESSAGES.map((msg) => {
          const isSent = msg.type === "sent";
          const isSelected = selected.includes(msg.id);
          const isStarred = starred.includes(msg.id);
          const msgReaction = reactions[msg.id];

          return (
            <Box
              key={msg.id}
              sx={{
                display: "flex",
                alignItems: "center",
                mb: 0.75,
                bgcolor: isSelected ? alpha("#00a884", 0.12) : "transparent",
                borderRadius: 1,
                px: 0.5,
                py: 0.3,
                transition: "background-color 0.15s",
              }}
            >
              {/* Checkbox */}
              <Checkbox
                checked={isSelected}
                onChange={() => toggleSelect(msg.id)}
                icon={<RadioButtonUncheckedIcon sx={{ color: "#8696a0" }} />}
                checkedIcon={<CheckCircleIcon sx={{ color: "#00a884" }} />}
                sx={{ p: 0.5, mr: 0.5 }}
              />

              {/* Message */}
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  justifyContent: isSent ? "flex-end" : "flex-start",
                }}
              >
                {!isSent && (
                  <Avatar
                    src={(msg as any).avatar}
                    sx={{ width: 28, height: 28, mr: 0.5, mt: 0.5, flexShrink: 0 }}
                  />
                )}
                <Box sx={{ maxWidth: "70%", position: "relative" }}>
                  <Paper
                    elevation={0}
                    onClick={() => toggleSelect(msg.id)}
                    sx={{
                      bgcolor: isSent ? "#005c4b" : "#202c33",
                      px: 1.5,
                      pt: 0.8,
                      pb: 0.5,
                      borderRadius: isSent
                        ? "12px 12px 4px 12px"
                        : "12px 12px 12px 4px",
                      border: isSelected
                        ? `1.5px solid ${alpha("#00a884", 0.6)}`
                        : "1.5px solid transparent",
                      cursor: "pointer",
                    }}
                  >
                    {!isSent && (
                      <Typography sx={{ color: "#00a884", fontSize: "0.75rem", fontWeight: 600, mb: 0.2 }}>
                        {(msg as any).sender}
                      </Typography>
                    )}
                    <Box sx={{ display: "flex", alignItems: "flex-end", gap: 0.5 }}>
                      <Typography sx={{ color: "#e9edef", fontSize: "0.9rem", lineHeight: 1.4, flex: 1 }}>
                        {msg.text}
                      </Typography>
                      {isStarred && (
                        <StarIcon sx={{ fontSize: 12, color: "#f0b429", flexShrink: 0 }} />
                      )}
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 0.3, mt: 0.2 }}>
                      <Typography sx={{ color: "#8696a0", fontSize: "0.65rem" }}>{msg.time}</Typography>
                      {isSent && (
                        <DoneAllIcon
                          sx={{
                            fontSize: 13,
                            color: (msg as any).status === "read" ? "#53bdeb" : "#8696a0",
                          }}
                        />
                      )}
                    </Box>
                  </Paper>

                  {msgReaction && (
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: -14,
                        right: isSent ? 4 : "auto",
                        left: isSent ? "auto" : 4,
                        bgcolor: "#202c33",
                        border: "1px solid #2a3942",
                        borderRadius: 10,
                        px: 0.8,
                        py: 0.1,
                        fontSize: "0.75rem",
                      }}
                    >
                      {msgReaction}
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* Delete Dialog */}
      <Dialog
        open={deleteDialog}
        onClose={() => setDeleteDialog(false)}
        PaperProps={{
          sx: {
            bgcolor: "#233138",
            color: "#e9edef",
            borderRadius: 2,
            width: "85%",
            maxWidth: 360,
          },
        }}
      >
        <DialogTitle sx={{ color: "#e9edef", fontWeight: 600, pb: 1 }}>
          Delete message?
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#8696a0", fontSize: "0.9rem" }}>
            {selected.length} message{selected.length > 1 ? "s" : ""} will be deleted.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2, gap: 1, flexDirection: "column", alignItems: "stretch" }}>
          <Button
            variant="contained"
            onClick={() => {
              setDeleteDialog(false);
              setToast("Deleted for everyone");
              setSelected([]);
            }}
            sx={{
              bgcolor: "#ef5350",
              color: "#fff",
              textTransform: "none",
              "&:hover": { bgcolor: "#d32f2f" },
            }}
          >
            Delete for everyone
          </Button>
          <Button
            onClick={() => {
              setDeleteDialog(false);
              setToast("Deleted for me");
              setSelected([]);
            }}
            sx={{ color: "#00a884", textTransform: "none" }}
          >
            Delete for me
          </Button>
          <Button
            onClick={() => setDeleteDialog(false)}
            sx={{ color: "#8696a0", textTransform: "none" }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>

      {/* Toast */}
      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={2000}
        onClose={() => setToast("")}
        message={toast}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        ContentProps={{ sx: { bgcolor: "#233138", color: "#e9edef" } }}
      />
    </Box>
  );
}