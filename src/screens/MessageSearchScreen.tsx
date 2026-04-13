import { useState, useMemo } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";
import Avatar from "@mui/material/Avatar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ClearIcon from "@mui/icons-material/Clear";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { alpha } from "@mui/material/styles";

const ALL_MESSAGES = [
  {
    id: "m1",
    type: "received",
    sender: "Maria Gomez",
    avatar: "https://picsum.photos/seed/maria/40/40",
    text: "Don't forget Sarah's birthday party on Saturday",
    time: "Mon, 10:30 AM",
    date: "MONDAY, 14 JANUARY",
  },
  {
    id: "m2",
    type: "sent",
    text: "I already bought a gift for her birthday 🎁",
    time: "Mon, 10:32 AM",
    date: "MONDAY, 14 JANUARY",
    status: "read",
  },
  {
    id: "m3",
    type: "received",
    sender: "Maria Gomez",
    avatar: "https://picsum.photos/seed/maria/40/40",
    text: "Great! What did you get?",
    time: "Mon, 10:33 AM",
    date: "MONDAY, 14 JANUARY",
  },
  {
    id: "m4",
    type: "sent",
    text: "A book she wanted. See you at the birthday celebration!",
    time: "Mon, 10:35 AM",
    date: "MONDAY, 14 JANUARY",
    status: "read",
  },
  {
    id: "m5",
    type: "received",
    sender: "Maria Gomez",
    avatar: "https://picsum.photos/seed/maria/40/40",
    text: "Happy birthday! 🎂 Hope you have an amazing day",
    time: "Sat, 9:00 AM",
    date: "SATURDAY, 18 JANUARY",
  },
  {
    id: "m6",
    type: "sent",
    text: "Hey, are we still meeting at noon?",
    time: "Today, 10:14 AM",
    date: "TODAY",
    status: "delivered",
  },
  {
    id: "m7",
    type: "received",
    sender: "Maria Gomez",
    avatar: "https://picsum.photos/seed/maria/40/40",
    text: "Yes! See you at the birthday venue, Café Central",
    time: "Today, 10:16 AM",
    date: "TODAY",
  },
];

function highlight(text: string, query: string) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <Box
        component="span"
        sx={{ bgcolor: alpha("#f0b429", 0.35), color: "#f0b429", borderRadius: 0.5, px: 0.2 }}
      >
        {text.slice(idx, idx + query.length)}
      </Box>
      {text.slice(idx + query.length)}
    </>
  );
}

export default function MessageSearchScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [query, setQuery] = useState("birthday");
  const [currentMatch, setCurrentMatch] = useState(1);

  const matchIds = useMemo(() => {
    if (!query.trim()) return [];
    return ALL_MESSAGES.filter((m) =>
      m.text.toLowerCase().includes(query.toLowerCase())
    ).map((m) => m.id);
  }, [query]);

  const totalMatches = matchIds.length;

  const handleUp = () => {
    setCurrentMatch((prev) => (prev > 1 ? prev - 1 : totalMatches));
  };
  const handleDown = () => {
    setCurrentMatch((prev) => (prev < totalMatches ? prev + 1 : 1));
  };

  const currentMatchId = matchIds[currentMatch - 1];

  let lastDate = "";

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        bgcolor: "#0b141a",
      }}
    >
      {/* Search Toolbar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 0.5,
          py: 0.75,
          bgcolor: "#202c33",
          gap: 0.5,
          flexShrink: 0,
        }}
      >
        <IconButton
          onClick={() => navigate("ConversationScreen")}
          sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}
        >
          <ArrowBackIcon />
        </IconButton>

        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            bgcolor: "#2a3942",
            borderRadius: 2,
            px: 1.5,
            py: 0.3,
            gap: 0.5,
          }}
        >
          <TextField
            autoFocus
            placeholder="Search..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentMatch(1);
            }}
            variant="standard"
            fullWidth
            InputProps={{
              disableUnderline: true,
              sx: {
                color: "#e9edef",
                fontSize: "0.9rem",
                "& input": {
                  color: "#e9edef",
                  "&::placeholder": { color: "#8696a0" },
                },
              },
            }}
          />
          {query ? (
            <IconButton
              size="small"
              onClick={() => {
                setQuery("");
                setCurrentMatch(1);
              }}
              sx={{ color: "#8696a0", p: 0.3 }}
            >
              <ClearIcon fontSize="small" />
            </IconButton>
          ) : (
            <IconButton size="small" sx={{ color: "#8696a0", p: 0.3 }}>
              <CalendarTodayIcon fontSize="small" />
            </IconButton>
          )}
        </Box>

        {totalMatches > 0 && (
          <>
            <Typography sx={{ color: "#8696a0", fontSize: "0.8rem", whiteSpace: "nowrap", px: 0.5 }}>
              {currentMatch} of {totalMatches}
            </Typography>
            <IconButton
              size="small"
              onClick={handleUp}
              sx={{ color: "#aebac1", minWidth: 36, minHeight: 44 }}
            >
              <KeyboardArrowUpIcon />
            </IconButton>
            <IconButton
              size="small"
              onClick={handleDown}
              sx={{ color: "#aebac1", minWidth: 36, minHeight: 44 }}
            >
              <KeyboardArrowDownIcon />
            </IconButton>
          </>
        )}
      </Box>

      {/* Message List */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          px: 1.5,
          py: 1,
          backgroundImage: "linear-gradient(rgba(11,20,26,0.9) 0%, rgba(11,20,26,0.9) 100%)",
          bgcolor: "#0b141a",
        }}
      >
        {ALL_MESSAGES.map((msg) => {
          const showDate = msg.date !== lastDate;
          if (showDate) lastDate = msg.date;
          const isSent = msg.type === "sent";
          const isMatch = query && msg.text.toLowerCase().includes(query.toLowerCase());
          const isCurrent = msg.id === currentMatchId;

          return (
            <Box key={msg.id}>
              {showDate && (
                <Box sx={{ display: "flex", justifyContent: "center", my: 1.5 }}>
                  <Box
                    sx={{
                      bgcolor: alpha("#182229", 0.8),
                      px: 2,
                      py: 0.4,
                      borderRadius: 10,
                    }}
                  >
                    <Typography sx={{ color: "#8696a0", fontSize: "0.7rem", letterSpacing: 1 }}>
                      {msg.date}
                    </Typography>
                  </Box>
                </Box>
              )}

              <Box
                sx={{
                  display: "flex",
                  justifyContent: isSent ? "flex-end" : "flex-start",
                  mb: 0.5,
                }}
              >
                {!isSent && (
                  <Avatar
                    src={(msg as any).avatar}
                    sx={{ width: 28, height: 28, mr: 0.5, mt: 0.5, flexShrink: 0 }}
                  />
                )}
                <Paper
                  elevation={0}
                  sx={{
                    bgcolor: isCurrent
                      ? alpha("#f0b429", 0.25)
                      : isMatch
                      ? alpha(isSent ? "#005c4b" : "#202c33", 0.9)
                      : isSent
                      ? "#005c4b"
                      : "#202c33",
                    border: isCurrent ? `1.5px solid ${alpha("#f0b429", 0.7)}` : "1.5px solid transparent",
                    px: 1.5,
                    pt: 0.8,
                    pb: 0.5,
                    borderRadius: isSent
                      ? "12px 12px 4px 12px"
                      : "12px 12px 12px 4px",
                    maxWidth: "75%",
                    cursor: "pointer",
                  }}
                  onClick={() => navigate("ConversationScreen")}
                >
                  {!isSent && (
                    <Typography sx={{ color: "#00a884", fontSize: "0.75rem", fontWeight: 600, mb: 0.2 }}>
                      {(msg as any).sender}
                    </Typography>
                  )}
                  <Typography sx={{ color: "#e9edef", fontSize: "0.9rem", lineHeight: 1.4 }}>
                    {isMatch ? highlight(msg.text, query) : msg.text}
                  </Typography>
                  <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 0.4, mt: 0.2 }}>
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
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}