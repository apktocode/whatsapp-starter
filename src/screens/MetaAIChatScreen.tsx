import { useState, useRef, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { alpha } from "@mui/material/styles";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    text: "Hi! I am Meta AI, your WhatsApp assistant. How can I help you today? You can ask me about WhatsApp features, account issues, privacy settings, and more.",
    timestamp: "10:30 AM",
  },
];

const suggestedPrompts = [
  "How do I enable two-step verification?",
  "Why are my messages not delivering?",
  "How do I back up my chats?",
  "How do I create a WhatsApp group?",
];

const aiResponses: Record<string, string> = {
  "two-step": "To enable two-step verification: Go to Settings > Account > Two-step verification > Enable. You'll create a 6-digit PIN that will be required when registering your phone number again.",
  "messages not delivering": "If messages aren't delivering, check: 1) Your internet connection, 2) Whether the recipient has blocked you (single gray tick remains), 3) Whether the recipient's phone is off or out of service.",
  "back up": "To back up your chats: Go to Settings > Chats > Chat backup. You can back up to Google Drive (Android) or iCloud (iPhone). Tap 'Back up now' to start an immediate backup.",
  "group": "To create a group: Tap the new chat icon > New group, then select contacts to add. You can name your group and add an icon. Groups can have up to 1,024 members.",
  default: "That's a great question! I can help you with most WhatsApp features and troubleshooting. Could you provide more details about your issue so I can give you the most accurate help?",
};

function getAIResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("two-step") || lower.includes("verification") || lower.includes("2fa")) return aiResponses["two-step"];
  if (lower.includes("deliver") || lower.includes("message")) return aiResponses["messages not delivering"];
  if (lower.includes("back") || lower.includes("backup")) return aiResponses["back up"];
  if (lower.includes("group")) return aiResponses["group"];
  return aiResponses.default;
}

export default function MetaAIChatScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (text?: string) => {
    const msgText = text || input.trim();
    if (!msgText) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: msgText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        text: getAIResponse(msgText),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setLoading(false);
    }, 1200);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      <AppBar position="static" sx={{ bgcolor: "#1F2C34", boxShadow: "none" }}>
        <Toolbar>
          <IconButton edge="start" onClick={() => navigate("MetaAIThreadsScreen")} sx={{ color: "#AEBAC1", mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Avatar sx={{ bgcolor: "linear-gradient(135deg, #0063F7, #B044F8)", width: 38, height: 38, mr: 1.5 }}>
            <AutoAwesomeIcon sx={{ color: "#fff", fontSize: 20 }} />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1" sx={{ color: "#E9EDEF", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 700, lineHeight: 1.2 }}>
              Meta AI
            </Typography>
            <Typography variant="caption" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.75rem" }}>
              AI assistant
            </Typography>
          </Box>
          <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ color: "#AEBAC1" }}>
            <MoreVertIcon />
          </IconButton>
          <Menu
            anchorEl={menuAnchor}
            open={Boolean(menuAnchor)}
            onClose={() => setMenuAnchor(null)}
            PaperProps={{ sx: { bgcolor: "#233138", color: "#E9EDEF" } }}
          >
            <MenuItem onClick={() => { setMenuAnchor(null); navigate("ContactUsScreen"); }} sx={{ color: "#E9EDEF" }}>
              Contact Support
            </MenuItem>
            <MenuItem onClick={() => { setMenuAnchor(null); setMessages(initialMessages); }} sx={{ color: "#E9EDEF" }}>
              Clear chat
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Chat area */}
      <Box sx={{ flex: 1, overflow: "auto", px: 2, py: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
        {/* Suggested prompts (only at start) */}
        {messages.length === 1 && (
          <Box sx={{ mb: 1 }}>
            <Typography variant="caption" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", mb: 1, display: "block" }}>
              Try asking:
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {suggestedPrompts.map((prompt) => (
                <Chip
                  key={prompt}
                  label={prompt}
                  onClick={() => handleSend(prompt)}
                  sx={{
                    bgcolor: "#1F2C34",
                    color: "#00A884",
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    fontSize: "0.8rem",
                    border: "1px solid #2A3942",
                    cursor: "pointer",
                    "&:hover": { bgcolor: "#2A3942" },
                    height: "auto",
                    py: 0.5,
                    "& .MuiChip-label": { whiteSpace: "normal", lineHeight: 1.4 },
                  }}
                />
              ))}
            </Box>
          </Box>
        )}

        {messages.map((msg) => (
          <Box
            key={msg.id}
            sx={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              alignItems: "flex-end",
              gap: 1,
            }}
          >
            {msg.role === "assistant" && (
              <Avatar sx={{ width: 28, height: 28, bgcolor: "#0063F7", flexShrink: 0 }}>
                <AutoAwesomeIcon sx={{ fontSize: 14, color: "#fff" }} />
              </Avatar>
            )}
            <Box
              sx={{
                maxWidth: "78%",
                bgcolor: msg.role === "user" ? "#005C4B" : "#1F2C34",
                borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                px: 2,
                py: 1.5,
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  color: "#E9EDEF",
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  fontSize: "0.9rem",
                  lineHeight: 1.5,
                  whiteSpace: "pre-wrap",
                }}
              >
                {msg.text}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "#8696A0",
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  fontSize: "0.7rem",
                  display: "block",
                  textAlign: "right",
                  mt: 0.5,
                }}
              >
                {msg.timestamp}
              </Typography>
            </Box>
          </Box>
        ))}

        {loading && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar sx={{ width: 28, height: 28, bgcolor: "#0063F7", flexShrink: 0 }}>
              <AutoAwesomeIcon sx={{ fontSize: 14, color: "#fff" }} />
            </Avatar>
            <Box sx={{ bgcolor: "#1F2C34", borderRadius: "18px 18px 18px 4px", px: 2, py: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
              <CircularProgress size={14} sx={{ color: "#00A884" }} />
              <Typography variant="body2" sx={{ color: "#8696A0", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: "0.85rem" }}>
                Thinking...
              </Typography>
            </Box>
          </Box>
        )}
        <div ref={bottomRef} />
      </Box>

      {/* Input */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          borderTop: "1px solid #2A3942",
          bgcolor: "#111B21",
          display: "flex",
          alignItems: "flex-end",
          gap: 1,
        }}
      >
        <TextField
          fullWidth
          multiline
          maxRows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Meta AI..."
          variant="outlined"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              bgcolor: "#1F2C34",
              color: "#E9EDEF",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontSize: "0.9rem",
              borderRadius: 4,
              "& fieldset": { borderColor: "#2A3942" },
              "&:hover fieldset": { borderColor: "#00A884" },
              "&.Mui-focused fieldset": { borderColor: "#00A884" },
            },
            "& .MuiInputBase-input::placeholder": { color: "#8696A0", opacity: 1 },
          }}
        />
        <IconButton
          onClick={() => handleSend()}
          disabled={!input.trim() || loading}
          sx={{
            bgcolor: input.trim() && !loading ? "#00A884" : "#2A3942",
            color: input.trim() && !loading ? "#111B21" : "#8696A0",
            width: 44,
            height: 44,
            flexShrink: 0,
            "&:hover": { bgcolor: input.trim() && !loading ? "#06CF9C" : "#2A3942" },
          }}
        >
          <SendIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}