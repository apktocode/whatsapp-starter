import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";
import CloseIcon from "@mui/icons-material/Close";
import CheckIcon from "@mui/icons-material/Check";
import { alpha } from "@mui/material/styles";

const ORIGINAL_TEXT = "Let's meet at 3 PM!";

export default function EditMessageScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [text, setText] = useState("Let's meet at 4 PM! 📅");

  const isChanged = text.trim() !== ORIGINAL_TEXT && text.trim() !== "";
  const isEmpty = text.trim() === "";

  const handleConfirm = () => {
    if (!isChanged) return;
    navigate("ConversationScreen");
  };

  const handleClose = () => {
    navigate("ConversationScreen");
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        bgcolor: "#0b141a",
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
        }}
      >
        <IconButton
          onClick={handleClose}
          sx={{ color: "#aebac1", minWidth: 44, minHeight: 44 }}
        >
          <CloseIcon />
        </IconButton>
        <Typography
          sx={{
            flex: 1,
            color: "#e9edef",
            fontWeight: 600,
            fontSize: "1rem",
          }}
        >
          Edit message
        </Typography>
        <IconButton
          onClick={handleConfirm}
          disabled={!isChanged || isEmpty}
          sx={{
            minWidth: 44,
            minHeight: 44,
            color: isChanged && !isEmpty ? "#00a884" : "#8696a0",
            opacity: isChanged && !isEmpty ? 1 : 0.5,
          }}
        >
          <CheckIcon />
        </IconButton>
      </Box>

      {/* Body */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          px: 2,
          py: 2,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        {/* Original message preview */}
        <Box>
          <Typography sx={{ color: "#8696a0", fontSize: "0.75rem", mb: 0.8, textTransform: "uppercase", letterSpacing: 0.5 }}>
            Original message
          </Typography>
          <Paper
            elevation={0}
            sx={{
              bgcolor: "#182229",
              borderLeft: "3px solid #00a884",
              borderRadius: 1,
              px: 1.5,
              py: 1,
            }}
          >
            <Typography sx={{ color: "#00a884", fontSize: "0.75rem", fontWeight: 600, mb: 0.3 }}>
              You
            </Typography>
            <Typography sx={{ color: "#8696a0", fontSize: "0.9rem", lineHeight: 1.4 }}>
              {ORIGINAL_TEXT}
            </Typography>
          </Paper>
        </Box>

        {/* Edit area */}
        <Box>
          <Typography sx={{ color: "#8696a0", fontSize: "0.75rem", mb: 0.8, textTransform: "uppercase", letterSpacing: 0.5 }}>
            Editing
          </Typography>
          <Paper
            elevation={0}
            sx={{
              bgcolor: "#202c33",
              borderRadius: 2,
              px: 1.5,
              py: 1.5,
              border: `1px solid ${alpha("#00a884", 0.3)}`,
            }}
          >
            <TextField
              multiline
              autoFocus
              fullWidth
              variant="standard"
              value={text}
              onChange={(e) => setText(e.target.value)}
              InputProps={{
                disableUnderline: true,
                sx: {
                  color: "#e9edef",
                  fontSize: "1rem",
                  lineHeight: 1.5,
                  alignItems: "flex-start",
                  "& textarea": {
                    color: "#e9edef",
                    fontSize: "1rem",
                    lineHeight: 1.5,
                  },
                },
              }}
              sx={{
                "& .MuiInputBase-root": {
                  padding: 0,
                },
              }}
            />
          </Paper>

          {/* Character count */}
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 0.5 }}>
            <Typography sx={{ color: text.length > 4000 ? "#ef5350" : "#8696a0", fontSize: "0.7rem" }}>
              {text.length} / 4096
            </Typography>
          </Box>
        </Box>

        {/* Status indicator */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 1.5,
            py: 1,
            bgcolor: alpha("#005c4b", 0.2),
            borderRadius: 1.5,
          }}
        >
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: isChanged && !isEmpty ? "#00a884" : "#8696a0",
              flexShrink: 0,
            }}
          />
          <Typography sx={{ color: "#8696a0", fontSize: "0.8rem" }}>
            {isEmpty
              ? "Message cannot be empty"
              : isChanged
              ? "Message edited — tap ✓ to save"
              : "No changes made"}
          </Typography>
        </Box>

        {/* Hint */}
        <Box
          sx={{
            bgcolor: "#202c33",
            borderRadius: 1.5,
            px: 1.5,
            py: 1,
          }}
        >
          <Typography sx={{ color: "#8696a0", fontSize: "0.78rem", lineHeight: 1.5 }}>
            You can edit messages within 15 minutes of sending. Recipients will see an "Edited" label on the message.
          </Typography>
        </Box>
      </Box>

      {/* Bottom send bar (visual) */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: 2,
          py: 1.5,
          bgcolor: "#202c33",
          borderTop: "1px solid #2a3942",
          flexShrink: 0,
        }}
      >
        <Typography sx={{ color: "#8696a0", fontSize: "0.85rem", flex: 1 }}>
          {isChanged && !isEmpty
            ? "Ready to save changes"
            : isEmpty
            ? "Enter a message to continue"
            : "Make changes above"}
        </Typography>
        <Box
          onClick={handleConfirm}
          sx={{
            bgcolor: isChanged && !isEmpty ? "#00a884" : alpha("#00a884", 0.3),
            borderRadius: "50%",
            width: 44,
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: isChanged && !isEmpty ? "pointer" : "default",
            transition: "all 0.2s",
          }}
        >
          <CheckIcon sx={{ color: isChanged && !isEmpty ? "#fff" : "#8696a0", fontSize: 20 }} />
        </Box>
      </Box>
    </Box>
  );
}