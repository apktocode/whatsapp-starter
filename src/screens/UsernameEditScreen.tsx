import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import InputAdornment from "@mui/material/InputAdornment";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { useState, useEffect, useRef } from "react";

const TAKEN_USERNAMES = ["maria", "user123", "whatsapp", "admin"];
const CURRENT_USERNAME = "maria_s";

export default function UsernameEditScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [username, setUsername] = useState(CURRENT_USERNAME);
  const [status, setStatus] = useState<"idle" | "checking" | "available" | "taken">("idle");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!username || username === CURRENT_USERNAME) {
      setStatus("idle");
      return;
    }
    if (username.length < 5) {
      setStatus("idle");
      return;
    }
    setStatus("checking");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (TAKEN_USERNAMES.includes(username.toLowerCase())) {
        setStatus("taken");
      } else {
        setStatus("available");
      }
    }, 800);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [username]);

  const canSave = status === "available" && username.length >= 5;

  const handleSave = () => {
    if (canSave) navigate("MyProfileScreen");
  };

  const getStatusIcon = () => {
    if (status === "checking") return <CircularProgress size={18} />;
    if (status === "available") return <CheckCircleIcon sx={{ color: "#4caf50", fontSize: 20 }} />;
    if (status === "taken") return <CancelIcon sx={{ color: "#f44336", fontSize: 20 }} />;
    return null;
  };

  const getStatusText = () => {
    if (status === "checking") return "";
    if (status === "available") return "Username is available";
    if (status === "taken") return "Username is not available";
    return "";
  };

  const getStatusColor = () => {
    if (status === "available") return "#4caf50";
    if (status === "taken") return "#f44336";
    return "text.secondary";
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", bgcolor: "background.default", color: "text.primary" }}>
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 1, pt: 2, pb: 1, bgcolor: "background.paper" }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <IconButton onClick={() => navigate("MyProfileScreen")} sx={{ color: "text.primary", mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontWeight: 600 }}>
            Username
          </Typography>
        </Box>
        <Button
          onClick={handleSave}
          disabled={!canSave}
          sx={{
            color: canSave ? "primary.main" : "text.disabled",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            textTransform: "none",
            fontWeight: 600,
            fontSize: 16,
          }}
        >
          Save
        </Button>
      </Box>

      <Box sx={{ p: 3, flex: 1 }}>
        {/* Explanation */}
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 3, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", lineHeight: 1.6 }}>
          Create a username so people can find and message you without needing your phone number.
        </Typography>

        {/* Input Field */}
        <TextField
          fullWidth
          value={username}
          onChange={(e) => {
            const val = e.target.value.replace(/[^a-zA-Z0-9_.]/g, "").slice(0, 25);
            setUsername(val);
          }}
          placeholder="your_username"
          variant="outlined"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Typography sx={{ color: "text.secondary", fontSize: 18, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>@</Typography>
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                {getStatusIcon()}
              </InputAdornment>
            ),
            sx: { fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", fontSize: 18 },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "divider" },
              "&:hover fieldset": { borderColor: "primary.main" },
              "&.Mui-focused fieldset": { borderColor: "primary.main" },
            },
          }}
        />

        {/* Status Text */}
        {getStatusText() && (
          <Typography variant="caption" sx={{ color: getStatusColor(), mt: 1, display: "block", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            {getStatusText()}
          </Typography>
        )}

        {/* Rules */}
        <Box sx={{ mt: 2 }}>
          <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 0.5, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            Username requirements:
          </Typography>
          {["At least 5 characters", "Letters, numbers, underscores, and periods only", "Cannot start or end with a period"].map((rule) => (
            <Typography key={rule} variant="caption" sx={{ color: "text.disabled", display: "block", mb: 0.25, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
              • {rule}
            </Typography>
          ))}
        </Box>

        {/* Learn More */}
        <Typography
          variant="body2"
          onClick={() => navigate("HelpCenterScreen")}
          sx={{
            color: "primary.main",
            mt: 3,
            cursor: "pointer",
            textDecoration: "underline",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          Learn more about usernames
        </Typography>
      </Box>
    </Box>
  );
}