import { useState, useRef, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Avatar from "@mui/material/Avatar";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import VideocamIcon from "@mui/icons-material/Videocam";
import CallIcon from "@mui/icons-material/Call";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import MicIcon from "@mui/icons-material/Mic";
import SendIcon from "@mui/icons-material/Send";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import DoneIcon from "@mui/icons-material/Done";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Fab from "@mui/material/Fab";
import Badge from "@mui/material/Badge";
import { alpha } from "@mui/material/styles";

const MESSAGES = [
  {
    id: "sys1",
    type: "system",
    text: "YESTERDAY",
  },
  {
    id: "m0",
    type: "received",
    sender: "Maria Gomez",
    text: "Hey! Are you free tomorrow?",
    time: "8:30 PM",
    reactions: [],
  },
  {
    id: "m1",
    type: "sent",
    text: "Yeah, what did you have in mind?",
    time: "8:32 PM",
    status: "read",
    reactions: [],
  },
  {
    id: "sys2",
    type: "system",
    text: "TODAY",
  },
  {
    id: "m2",
    type: "received",
    sender: "Maria Gomez",
    text: "Hey, are we still meeting at noon? 🙂",
    time: "10:14 AM",
    reactions: [],
  },
  {
    id: "m3",
    type: "sent",
    text: "Yes! See you at Café Central. Here's the address →",
    time: "10:15 AM",
    status: "read",
    linkPreview: {
      title: "Café Central, Gran Vía 45",
      domain: "maps.google.com",
      image: "https://picsum.photos/200/80",
    },
    reactions: [],
  },
  {
    id: "m4",
    type: "received",
    sender: "Maria Gomez",
    text: "Perfect 👍",
    time: "10:16 AM",
    reactions: [{ emoji: "👍", count: 1 }],
  },
  {
    id: "m5",
    type: "sent",
    isVoiceNote: true,
    duration: "0:08",
    time: "10:17 AM",
    status: "read",
    reactions: [],
  },
];

const CONTACT = {
  name: "Maria Gomez",
  status: "online",
  avatar: "https://picsum.photos/seed/maria/80/80",
};

export default function ConversationScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [inputText, setInputText] = useState("");
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [showScrollFab, setShowScrollFab] = useState(false);
  const [messages, setMessages] = useState(MESSAGES);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleScroll = () => {
    if (!listRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = listRef.current;
    const distanceFromBottom = scrollHeight - scrollTop - clientHeight;
    setShowScrollFab(distanceFromBottom > 200);
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMsg = {
      id: `m${Date.now()}`,
      type: "sent",
      text: inputText.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "sent",
      reactions: [],
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    setShowScrollFab(false);
  };

  const statusColor = (status: string) => {
    if (status === "read") return "#53bdeb";
    return "#8696a0";
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        bgcolor: "#0b141a",
        position: "relative",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 0.5,
          py: 1,
          bgcolor: "#202c33",
          gap: 1,
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Avatar
          src={CONTACT.avatar}
          sx={{ width: 40, height: 40, cursor: "pointer", flexShrink: 0 }}
          onClick={() => navigate("ContactDetailScreen")}
        />
        <Box
          sx={{ flex: 1, minWidth: 0, cursor: "pointer" }}
          onClick={() => navigate("ContactDetailScreen")}
        >
          <Typography
            sx={{
              color: "#e9edef",
              fontWeight: 600,
              fontSize: "1rem",
              lineHeight: 1.3,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {CONTACT.name}
          </Typography>
          <Typography sx={{ color: "#8696a0", fontSize: "0.75rem", lineHeight: 1.2 }}>
            {CONTACT.status}
          </Typography>
        </Box>
        <IconButton sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}>
          <VideocamIcon />
        </IconButton>
        <IconButton sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}>
          <CallIcon />
        </IconButton>
        <IconButton
          sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}
          onClick={(e) => setMenuAnchor(e.currentTarget)}
        >
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Overflow menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
        PaperProps={{ sx: { bgcolor: "#233138", color: "#e9edef" } }}
      >
        {[
          "View contact",
          "Search",
          "Mute notifications",
          "Disappearing messages",
          "Wallpaper",
          "Report",
          "Block",
          "Clear chat",
          "Export chat",
        ].map((item) => (
          <MenuItem
            key={item}
            onClick={() => {
              setMenuAnchor(null);
              if (item === "Search") navigate("MessageSearchScreen");
              if (item === "View contact") navigate("ContactDetailScreen");
            }}
            sx={{ fontSize: "0.9rem", color: "#e9edef" }}
          >
            {item}
          </MenuItem>
        ))}
      </Menu>

      {/* Message List */}
      <Box
        ref={listRef}
        onScroll={handleScroll}
        sx={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          px: 1.5,
          py: 1,
          backgroundImage:
            "url(https://picsum.photos/seed/wabg/400/800)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            bgcolor: alpha("#0b141a", 0.85),
            pointerEvents: "none",
            zIndex: 0,
          },
        }}
      >
        <Box sx={{ position: "relative", zIndex: 1 }}>
          {messages.map((msg) => {
            if (msg.type === "system") {
              return (
                <Box
                  key={msg.id}
                  sx={{ display: "flex", justifyContent: "center", my: 1.5 }}
                >
                  <Box
                    sx={{
                      bgcolor: alpha("#182229", 0.8),
                      px: 2,
                      py: 0.4,
                      borderRadius: 10,
                    }}
                  >
                    <Typography sx={{ color: "#8696a0", fontSize: "0.7rem", letterSpacing: 1 }}>
                      {msg.text}
                    </Typography>
                  </Box>
                </Box>
              );
            }

            const isSent = msg.type === "sent";

            return (
              <Box
                key={msg.id}
                sx={{
                  display: "flex",
                  justifyContent: isSent ? "flex-end" : "flex-start",
                  mb: msg.reactions && msg.reactions.length > 0 ? 2.5 : 0.5,
                }}
              >
                <Box sx={{ maxWidth: "75%", position: "relative" }}>
                  <Paper
                    elevation={0}
                    sx={{
                      bgcolor: isSent ? "#005c4b" : "#202c33",
                      px: 1.5,
                      pt: 1,
                      pb: 0.5,
                      borderRadius: isSent
                        ? "12px 12px 4px 12px"
                        : "12px 12px 12px 4px",
                      cursor: "pointer",
                      "&:active": {
                        bgcolor: isSent ? alpha("#005c4b", 0.8) : alpha("#202c33", 0.8),
                      },
                    }}
                    onClick={() => navigate("MessageSearchScreen")}
                  >
                    {/* Voice note */}
                    {(msg as any).isVoiceNote ? (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 180 }}>
                        <IconButton sx={{ color: "#00a884", p: 0.5 }}>
                          <PlayArrowIcon fontSize="small" />
                        </IconButton>
                        <Box
                          sx={{
                            flex: 1,
                            height: 3,
                            bgcolor: alpha("#8696a0", 0.4),
                            borderRadius: 2,
                            position: "relative",
                          }}
                        >
                          <Box
                            sx={{
                              position: "absolute",
                              left: 0,
                              top: 0,
                              height: "100%",
                              width: "30%",
                              bgcolor: "#00a884",
                              borderRadius: 2,
                            }}
                          />
                        </Box>
                        <Typography sx={{ color: "#8696a0", fontSize: "0.7rem" }}>
                          {(msg as any).duration}
                        </Typography>
                      </Box>
                    ) : (
                      <>
                        {/* Link preview */}
                        {(msg as any).linkPreview && (
                          <Box
                            sx={{
                              bgcolor: alpha("#182229", 0.6),
                              borderRadius: 1,
                              overflow: "hidden",
                              mb: 0.5,
                              borderLeft: "3px solid #00a884",
                            }}
                          >
                            <Box
                              component="img"
                              src={(msg as any).linkPreview.image}
                              sx={{ width: "100%", height: 60, objectFit: "cover" }}
                            />
                            <Box sx={{ px: 1, py: 0.5 }}>
                              <Typography sx={{ color: "#e9edef", fontSize: "0.75rem", fontWeight: 600 }}>
                                {(msg as any).linkPreview.title}
                              </Typography>
                              <Typography sx={{ color: "#8696a0", fontSize: "0.65rem" }}>
                                {(msg as any).linkPreview.domain}
                              </Typography>
                            </Box>
                          </Box>
                        )}
                        <Typography sx={{ color: "#e9edef", fontSize: "0.9rem", lineHeight: 1.4 }}>
                          {msg.text}
                        </Typography>
                      </>
                    )}

                    {/* Time and status */}
                    <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 0.4, mt: 0.3 }}>
                      <Typography sx={{ color: "#8696a0", fontSize: "0.65rem" }}>
                        {msg.time}
                      </Typography>
                      {isSent && (
                        (msg as any).status === "read" ? (
                          <DoneAllIcon sx={{ fontSize: 14, color: statusColor("read") }} />
                        ) : (msg as any).status === "delivered" ? (
                          <DoneAllIcon sx={{ fontSize: 14, color: statusColor("delivered") }} />
                        ) : (
                          <DoneIcon sx={{ fontSize: 14, color: "#8696a0" }} />
                        )
                      )}
                    </Box>
                  </Paper>

                  {/* Reactions */}
                  {msg.reactions && msg.reactions.length > 0 && (
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: -22,
                        right: isSent ? 0 : "auto",
                        left: isSent ? "auto" : 0,
                        display: "flex",
                        gap: 0.3,
                      }}
                    >
                      {msg.reactions.map((r: any, i: number) => (
                        <Box
                          key={i}
                          sx={{
                            bgcolor: "#202c33",
                            border: "1px solid #2a3942",
                            borderRadius: 10,
                            px: 0.8,
                            py: 0.2,
                            display: "flex",
                            alignItems: "center",
                            gap: 0.3,
                          }}
                        >
                          <Typography sx={{ fontSize: "0.75rem" }}>{r.emoji}</Typography>
                          <Typography sx={{ color: "#8696a0", fontSize: "0.65rem" }}>{r.count}</Typography>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>
              </Box>
            );
          })}
          <div ref={messagesEndRef} />
        </Box>
      </Box>

      {/* Scroll to bottom FAB */}
      {showScrollFab && (
        <Fab
          size="small"
          onClick={scrollToBottom}
          sx={{
            position: "absolute",
            bottom: 80,
            right: 16,
            bgcolor: "#202c33",
            color: "#aebac1",
            zIndex: 20,
            "&:hover": { bgcolor: "#2a3942" },
          }}
        >
          <Badge badgeContent={2} color="primary">
            <KeyboardArrowDownIcon />
          </Badge>
        </Fab>
      )}

      {/* Input Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-end",
          gap: 1,
          px: 1,
          py: 1,
          bgcolor: "#202c33",
          flexShrink: 0,
        }}
      >
        <IconButton sx={{ color: "#aebac1", minWidth: 44, minHeight: 44, pb: 0.5 }}>
          <EmojiEmotionsIcon />
        </IconButton>

        <Box
          sx={{
            flex: 1,
            bgcolor: "#2a3942",
            borderRadius: 3,
            display: "flex",
            alignItems: "flex-end",
            px: 1.5,
            py: 0.5,
          }}
        >
          <TextField
            multiline
            maxRows={5}
            placeholder="Message"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            variant="standard"
            fullWidth
            InputProps={{
              disableUnderline: true,
              sx: {
                color: "#e9edef",
                fontSize: "0.9rem",
                "& textarea": {
                  color: "#e9edef",
                  "&::placeholder": { color: "#8696a0" },
                },
              },
            }}
            sx={{ flex: 1 }}
          />
          <IconButton
            sx={{ color: "#aebac1", p: 0.5, minWidth: 36, minHeight: 36 }}
            onClick={() => navigate("MediaPickerScreen")}
          >
            <AttachFileIcon fontSize="small" />
          </IconButton>
          {!inputText && (
            <IconButton
              sx={{ color: "#aebac1", p: 0.5, minWidth: 36, minHeight: 36 }}
              onClick={() => navigate("MediaPickerScreen")}
            >
              <CameraAltIcon fontSize="small" />
            </IconButton>
          )}
        </Box>

        {inputText ? (
          <IconButton
            onClick={handleSend}
            sx={{
              bgcolor: "#00a884",
              color: "#fff",
              minWidth: 44,
              minHeight: 44,
              "&:hover": { bgcolor: "#02c797" },
              borderRadius: "50%",
            }}
          >
            <SendIcon />
          </IconButton>
        ) : (
          <IconButton
            sx={{
              bgcolor: "#00a884",
              color: "#fff",
              minWidth: 44,
              minHeight: 44,
              "&:hover": { bgcolor: "#02c797" },
              borderRadius: "50%",
            }}
          >
            <MicIcon />
          </IconButton>
        )}
      </Box>
    </Box>
  );
}