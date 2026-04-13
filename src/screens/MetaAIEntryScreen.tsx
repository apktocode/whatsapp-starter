import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import SendIcon from "@mui/icons-material/Send";
import MicIcon from "@mui/icons-material/Mic";

const SUGGESTION_CHIPS = [
  "Write a thank-you note for a job interview",
  "What are some fun facts about the ocean?",
  "Help me come up with a birthday gift idea",
  "Summarize the news in 5 bullets",
  "Plan a weekend trip for two",
  "Explain machine learning simply",
];

export default function MetaAIEntryScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    navigate("MetaAIChatScreen");
  };

  const handleChipTap = (text: string) => {
    setInput(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        bgcolor: "#0B141A",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: "env(safe-area-inset-top, 0px)",
          minHeight: 56,
          bgcolor: "#1F2C34",
          flexShrink: 0,
          gap: 1,
        }}
      >
        <IconButton onClick={() => navigate("MetaAIThreadsScreen")} sx={{ color: "#AEBAC1" }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ color: "#E9EDEF", fontWeight: 600, fontSize: 18, flex: 1 }}>
          Meta AI
        </Typography>
      </Box>

      {/* Welcome area */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: 3,
          gap: 3,
          overflowY: "auto",
          py: 4,
        }}
      >
        {/* AI Avatar / Icon */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <Box
            sx={{
              width: 88,
              height: 88,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #00A884 0%, #0E7AFF 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 32px rgba(0,168,132,0.35)",
            }}
          >
            <AutoAwesomeIcon sx={{ color: "#fff", fontSize: 44 }} />
          </Box>
          <Typography
            sx={{
              color: "#E9EDEF",
              fontSize: 24,
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            Hi, I'm Meta AI
          </Typography>
          <Typography
            sx={{
              color: "#8696A0",
              fontSize: 15,
              textAlign: "center",
              lineHeight: 1.6,
              maxWidth: 300,
            }}
          >
            Your AI assistant. Ask me anything — I can help you write, plan, explain, and more.
          </Typography>
        </Box>

        {/* Suggestion chips */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
          }}
        >
          <Typography
            sx={{
              color: "#8696A0",
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: 1,
              textAlign: "center",
              mb: 0.5,
            }}
          >
            Try asking
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
              justifyContent: "center",
            }}
          >
            {SUGGESTION_CHIPS.map((chip) => (
              <Paper
                key={chip}
                onClick={() => handleChipTap(chip)}
                elevation={0}
                sx={{
                  bgcolor: "#1F2C34",
                  border: "1px solid",
                  borderColor: alpha("#00A884", 0.35),
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  cursor: "pointer",
                  maxWidth: "100%",
                  "&:hover": {
                    bgcolor: alpha("#00A884", 0.1),
                    borderColor: "#00A884",
                  },
                  transition: "all 0.15s ease",
                }}
              >
                <Typography
                  sx={{
                    color: "#E9EDEF",
                    fontSize: 13,
                    lineHeight: 1.4,
                  }}
                >
                  {chip}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Box>

        {/* Privacy note */}
        <Box
          sx={{
            bgcolor: alpha("#AEBAC1", 0.06),
            borderRadius: 2,
            px: 2,
            py: 1.5,
            width: "100%",
          }}
        >
          <Typography
            sx={{
              color: "#8696A0",
              fontSize: 12,
              textAlign: "center",
              lineHeight: 1.5,
            }}
          >
            🔒 Your conversations with Meta AI are not end-to-end encrypted. Meta may review them to improve AI quality.
          </Typography>
        </Box>
      </Box>

      {/* Composer */}
      <Box
        sx={{
          px: 1,
          py: 1,
          pb: "calc(env(safe-area-inset-bottom, 0px) + 8px)",
          bgcolor: "#1F2C34",
          flexShrink: 0,
          display: "flex",
          alignItems: "flex-end",
          gap: 1,
        }}
      >
        <Box
          sx={{
            flex: 1,
            bgcolor: "#2A3942",
            borderRadius: 3,
            display: "flex",
            alignItems: "flex-end",
            px: 1.5,
            py: 0.5,
            minHeight: 48,
          }}
        >
          <TextField
            fullWidth
            multiline
            maxRows={4}
            placeholder="Ask Meta AI..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            variant="standard"
            InputProps={{
              disableUnderline: true,
              sx: { color: "#E9EDEF", fontSize: 15, py: 0.5 },
            }}
            sx={{ flex: 1 }}
          />
        </Box>
        <IconButton
          onClick={input.trim() ? handleSend : undefined}
          sx={{
            width: 48,
            height: 48,
            bgcolor: input.trim() ? "#00A884" : "#374248",
            color: input.trim() ? "#fff" : "#8696A0",
            borderRadius: "50%",
            flexShrink: 0,
            "&:hover": { bgcolor: input.trim() ? "#02C39A" : "#374248" },
            transition: "all 0.2s ease",
          }}
        >
          {input.trim() ? <SendIcon sx={{ fontSize: 20 }} /> : <MicIcon sx={{ fontSize: 20 }} />}
        </IconButton>
      </Box>
    </Box>
  );
}