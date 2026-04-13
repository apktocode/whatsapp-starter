import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import Slider from "@mui/material/Slider";
import Paper from "@mui/material/Paper";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PaletteIcon from "@mui/icons-material/Palette";
import WallpaperIcon from "@mui/icons-material/Wallpaper";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import FormatSizeIcon from "@mui/icons-material/FormatSize";
import ChatIcon from "@mui/icons-material/Chat";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const THEMES = [
  { id: "dark", label: "Dark", icon: <DarkModeIcon /> },
  { id: "light", label: "Light", icon: <LightModeIcon /> },
  { id: "system", label: "System default", icon: <PhoneAndroidIcon /> },
];

const WALLPAPERS = [
  { id: "w1", src: "https://picsum.photos/seed/wall1/80/80" },
  { id: "w2", src: "https://picsum.photos/seed/wall2/80/80" },
  { id: "w3", src: "https://picsum.photos/seed/wall3/80/80" },
  { id: "w4", src: "https://picsum.photos/seed/wall4/80/80" },
  { id: "w5", src: "https://picsum.photos/seed/wall5/80/80" },
  { id: "w6", src: "https://picsum.photos/seed/wall6/80/80" },
];

const FONT_SIZE_MARKS = [
  { value: 0, label: "S" },
  { value: 1, label: "M" },
  { value: 2, label: "L" },
  { value: 3, label: "XL" },
];

export default function AppearanceSettingsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [theme, setTheme] = useState("dark");
  const [fontSize, setFontSize] = useState(1);
  const [selectedWallpaper, setSelectedWallpaper] = useState("w1");
  const [enterToSend, setEnterToSend] = useState(false);
  const [previewEmoji, setPreviewEmoji] = useState(true);

  const previewFontSize = ["0.8rem", "0.95rem", "1.1rem", "1.3rem"][fontSize];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      {/* Header */}
      <Box sx={{ bgcolor: "#1F2C34", px: 1, pt: 5, pb: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton onClick={() => navigate("SettingsScreen")} sx={{ color: "#aaa" }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: "1.1rem" }}>
          Appearance
        </Typography>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Theme Section */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 1 }}>
          <Box sx={{ px: 3, pt: 2, pb: 1, display: "flex", alignItems: "center", gap: 1.5 }}>
            <PaletteIcon sx={{ color: "#25D366", fontSize: 22 }} />
            <Typography sx={{ color: "#25D366", fontSize: "0.78rem", fontWeight: 600, letterSpacing: 0.5 }}>
              THEME
            </Typography>
          </Box>
          <FormControl component="fieldset" sx={{ width: "100%" }}>
            <RadioGroup value={theme} onChange={(e) => setTheme(e.target.value)}>
              {THEMES.map((t, index) => (
                <React.Fragment key={t.id}>
                  <FormControlLabel
                    value={t.id}
                    control={<Radio sx={{ color: "#8696A0", "&.Mui-checked": { color: "#25D366" } }} />}
                    label={
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Box sx={{ color: "#8696A0" }}>{t.icon}</Box>
                        <Typography sx={{ color: "#E9EDEF", fontSize: "0.95rem" }}>{t.label}</Typography>
                      </Box>
                    }
                    sx={{ mx: 0, px: 2, py: 1, "& .MuiFormControlLabel-label": { flex: 1 } }}
                  />
                  {index < THEMES.length - 1 && <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 6 }} />}
                </React.Fragment>
              ))}
            </RadioGroup>
          </FormControl>
        </Box>

        {/* Wallpaper Section */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 1 }}>
          <Box sx={{ px: 3, pt: 2, pb: 1, display: "flex", alignItems: "center", gap: 1.5 }}>
            <WallpaperIcon sx={{ color: "#25D366", fontSize: 22 }} />
            <Typography sx={{ color: "#25D366", fontSize: "0.78rem", fontWeight: 600, letterSpacing: 0.5 }}>
              CHAT WALLPAPER
            </Typography>
          </Box>
          <Box sx={{ px: 2, pb: 2 }}>
            <Typography sx={{ color: "#8696A0", fontSize: "0.82rem", mb: 1.5, px: 1 }}>
              Choose a wallpaper for your chat backgrounds
            </Typography>
            <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", px: 1 }}>
              {WALLPAPERS.map((w) => (
                <Box
                  key={w.id}
                  onClick={() => setSelectedWallpaper(w.id)}
                  sx={{
                    width: 72,
                    height: 72,
                    borderRadius: 2,
                    overflow: "hidden",
                    cursor: "pointer",
                    border: selectedWallpaper === w.id ? "3px solid #25D366" : "3px solid transparent",
                    transition: "border-color 0.2s",
                    flexShrink: 0,
                  }}
                >
                  <img src={w.src} alt="wallpaper" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </Box>
              ))}
              <Box
                sx={{
                  width: 72,
                  height: 72,
                  borderRadius: 2,
                  bgcolor: alpha("#fff", 0.08),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  border: "2px dashed",
                  borderColor: alpha("#fff", 0.2),
                }}
              >
                <Typography sx={{ color: "#8696A0", fontSize: "0.7rem", textAlign: "center", px: 0.5 }}>
                  Custom
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Font Size Section */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 1 }}>
          <Box sx={{ px: 3, pt: 2, pb: 1, display: "flex", alignItems: "center", gap: 1.5 }}>
            <TextFieldsIcon sx={{ color: "#25D366", fontSize: 22 }} />
            <Typography sx={{ color: "#25D366", fontSize: "0.78rem", fontWeight: 600, letterSpacing: 0.5 }}>
              FONT SIZE
            </Typography>
          </Box>
          <Box sx={{ px: 3, pb: 2 }}>
            {/* Preview */}
            <Paper
              sx={{
                bgcolor: alpha("#25D366", 0.1),
                borderRadius: 3,
                p: 2,
                mb: 3,
                border: `1px solid ${alpha("#25D366", 0.2)}`,
              }}
            >
              <Typography sx={{ color: "#E9EDEF", fontSize: previewFontSize, lineHeight: 1.5 }}>
                This is a preview of how your chat messages will look with the selected font size.
              </Typography>
              <Typography sx={{ color: "#8696A0", fontSize: "0.7rem", mt: 1 }}>
                10:32 AM ✓✓
              </Typography>
            </Paper>
            <Slider
              value={fontSize}
              onChange={(_, val) => setFontSize(val as number)}
              min={0}
              max={3}
              step={1}
              marks={FONT_SIZE_MARKS}
              sx={{
                color: "#25D366",
                "& .MuiSlider-markLabel": { color: "#8696A0", fontSize: "0.8rem" },
                "& .MuiSlider-mark": { bgcolor: "#8696A0" },
              }}
            />
          </Box>
        </Box>

        {/* Chat Settings */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 1 }}>
          <Box sx={{ px: 3, pt: 2, pb: 1, display: "flex", alignItems: "center", gap: 1.5 }}>
            <ChatIcon sx={{ color: "#25D366", fontSize: 22 }} />
            <Typography sx={{ color: "#25D366", fontSize: "0.78rem", fontWeight: 600, letterSpacing: 0.5 }}>
              CHAT SETTINGS
            </Typography>
          </Box>

          <Box sx={{ px: 3, py: 1.5, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Box>
              <Typography sx={{ color: "#E9EDEF", fontSize: "0.95rem" }}>Enter to send</Typography>
              <Typography sx={{ color: "#8696A0", fontSize: "0.78rem" }}>Press Enter key to send messages</Typography>
            </Box>
            <Switch
              checked={enterToSend}
              onChange={(e) => setEnterToSend(e.target.checked)}
              sx={{
                "& .MuiSwitch-switchBase.Mui-checked": { color: "#25D366" },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#25D366" },
              }}
            />
          </Box>

          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />

          <Box sx={{ px: 3, py: 1.5, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Box>
              <Typography sx={{ color: "#E9EDEF", fontSize: "0.95rem" }}>Preview emoji</Typography>
              <Typography sx={{ color: "#8696A0", fontSize: "0.78rem" }}>Show emoji preview when typing</Typography>
            </Box>
            <Switch
              checked={previewEmoji}
              onChange={(e) => setPreviewEmoji(e.target.checked)}
              sx={{
                "& .MuiSwitch-switchBase.Mui-checked": { color: "#25D366" },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#25D366" },
              }}
            />
          </Box>

          <Divider sx={{ bgcolor: alpha("#fff", 0.05), ml: 3 }} />

          <ListItemButton
            onClick={() => navigate("BackupStorageScreen")}
            sx={{ px: 3, py: 1.5, "&:hover": { bgcolor: alpha("#fff", 0.04) } }}
          >
            <ListItemText
              primary={<Typography sx={{ color: "#E9EDEF", fontSize: "0.95rem" }}>Chat backup</Typography>}
              secondary={<Typography sx={{ color: "#8696A0", fontSize: "0.78rem" }}>Last backed up today at 2:15 AM</Typography>}
            />
            <ChevronRightIcon sx={{ color: "#8696A0" }} />
          </ListItemButton>
        </Box>

        {/* Accessibility */}
        <Box sx={{ bgcolor: "#1F2C34", mb: 3 }}>
          <Box sx={{ px: 3, pt: 2, pb: 1, display: "flex", alignItems: "center", gap: 1.5 }}>
            <FormatSizeIcon sx={{ color: "#25D366", fontSize: 22 }} />
            <Typography sx={{ color: "#25D366", fontSize: "0.78rem", fontWeight: 600, letterSpacing: 0.5 }}>
              ACCESSIBILITY
            </Typography>
          </Box>
          <Box sx={{ px: 3, py: 1.5, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Box>
              <Typography sx={{ color: "#E9EDEF", fontSize: "0.95rem" }}>Use high contrast colors</Typography>
              <Typography sx={{ color: "#8696A0", fontSize: "0.78rem" }}>Improve readability for low vision users</Typography>
            </Box>
            <Switch
              defaultChecked={false}
              sx={{
                "& .MuiSwitch-switchBase.Mui-checked": { color: "#25D366" },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#25D366" },
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}