import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { alpha } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import HdIcon from "@mui/icons-material/Hd";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const ALBUMS = [
  { id: "all", name: "All Media", count: 1284, src: "https://picsum.photos/seed/all/60/60" },
  { id: "camera", name: "Camera", count: 892, src: "https://picsum.photos/seed/camera/60/60" },
  { id: "screenshots", name: "Screenshots", count: 234, src: "https://picsum.photos/seed/screenshots/60/60" },
  { id: "whatsapp", name: "WhatsApp Images", count: 158, src: "https://picsum.photos/seed/wa/60/60" },
  { id: "downloads", name: "Downloads", count: 42, src: "https://picsum.photos/seed/dl/60/60" },
];

const ALL_MEDIA = [
  { id: "p1", type: "photo", src: "https://picsum.photos/seed/pic1/300/300", date: "Nov 13" },
  { id: "p2", type: "video", src: "https://picsum.photos/seed/vid1/300/300", date: "Nov 13", duration: "0:15" },
  { id: "p3", type: "photo", src: "https://picsum.photos/seed/pic3/300/300", date: "Nov 13" },
  { id: "p4", type: "photo", src: "https://picsum.photos/seed/pic4/300/300", date: "Nov 12" },
  { id: "p5", type: "photo", src: "https://picsum.photos/seed/pic5/300/300", date: "Nov 12" },
  { id: "p6", type: "photo", src: "https://picsum.photos/seed/pic6/300/300", date: "Nov 12" },
  { id: "p7", type: "photo", src: "https://picsum.photos/seed/pic7/300/300", date: "Nov 11" },
  { id: "p8", type: "video", src: "https://picsum.photos/seed/vid2/300/300", date: "Nov 11", duration: "1:02" },
  { id: "p9", type: "photo", src: "https://picsum.photos/seed/pic9/300/300", date: "Nov 11" },
  { id: "p10", type: "photo", src: "https://picsum.photos/seed/pic10/300/300", date: "Nov 10" },
  { id: "p11", type: "photo", src: "https://picsum.photos/seed/pic11/300/300", date: "Nov 10" },
  { id: "p12", type: "video", src: "https://picsum.photos/seed/vid3/300/300", date: "Nov 9", duration: "0:45" },
];

const MAX_SELECT = 10;

export default function MediaPickerScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [albumSheetOpen, setAlbumSheetOpen] = useState(false);
  const [activeAlbum, setActiveAlbum] = useState(ALBUMS[1]);
  const [quality, setQuality] = useState<"HD" | "Original">("HD");
  const [caption, setCaption] = useState("");

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds((prev) => prev.filter((x) => x !== id));
    } else {
      if (selectedIds.length >= MAX_SELECT) return;
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  const getSelectionOrder = (id: string) => {
    const idx = selectedIds.indexOf(id);
    return idx >= 0 ? idx + 1 : null;
  };

  const handleSend = () => {
    navigate("ConversationScreen");
  };

  const handleAlbumSelect = (album: typeof ALBUMS[0]) => {
    setActiveAlbum(album);
    setAlbumSheetOpen(false);
  };

  const cycleQuality = () => {
    setQuality((q) => (q === "HD" ? "Original" : "HD"));
  };

  const selectedItems = selectedIds.map((id) => ALL_MEDIA.find((m) => m.id === id)!).filter(Boolean);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111b21" }}>
      {/* Top Bar */}
      <Box
        sx={{
          bgcolor: "#1f2c34",
          pt: "env(safe-area-inset-top, 0px)",
          flexShrink: 0,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", px: 1, height: 56 }}>
          <IconButton onClick={() => navigate("ConversationScreen")} sx={{ color: "#aebac1" }}>
            <CloseIcon />
          </IconButton>
          <Box
            onClick={() => setAlbumSheetOpen(true)}
            sx={{
              flex: 1,
              ml: 1,
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              cursor: "pointer",
            }}
          >
            <Typography sx={{ color: "#e9edef", fontWeight: 500, fontSize: 18 }}>
              {activeAlbum.name}
            </Typography>
            <KeyboardArrowDownIcon sx={{ color: "#00a884", fontSize: 22 }} />
          </Box>
          <IconButton onClick={cycleQuality} sx={{ color: "#aebac1" }}>
            <HdIcon sx={{ color: quality === "HD" ? "#00a884" : "#aebac1" }} />
          </IconButton>
        </Box>
        {quality === "Original" && (
          <Box sx={{ px: 2, pb: 1 }}>
            <Typography sx={{ color: "#00a884", fontSize: 12 }}>
              Original quality selected
            </Typography>
          </Box>
        )}
      </Box>

      {/* Media Grid */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "2px",
          }}
        >
          {/* Camera cell */}
          <Box
            sx={{
              aspectRatio: "1",
              bgcolor: "#1f2c34",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              gap: 0.5,
              "&:active": { bgcolor: alpha("#00a884", 0.15) },
            }}
            onClick={() => navigate("ConversationScreen")}
          >
            <CameraAltIcon sx={{ color: "#aebac1", fontSize: 32 }} />
            <Typography sx={{ color: "#aebac1", fontSize: 11 }}>Camera</Typography>
          </Box>

          {ALL_MEDIA.map((item) => {
            const order = getSelectionOrder(item.id);
            const isSelected = order !== null;
            const atMax = selectedIds.length >= MAX_SELECT && !isSelected;

            return (
              <Box
                key={item.id}
                onClick={() => !atMax && toggleSelect(item.id)}
                sx={{
                  position: "relative",
                  aspectRatio: "1",
                  overflow: "hidden",
                  cursor: atMax ? "default" : "pointer",
                  bgcolor: "#1f2c34",
                }}
              >
                <Box
                  component="img"
                  src={item.src}
                  alt=""
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    opacity: atMax ? 0.4 : isSelected ? 0.7 : 1,
                  }}
                />
                {item.type === "video" && (
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 4,
                      right: 6,
                      color: "#fff",
                      fontSize: 11,
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      gap: 0.3,
                      textShadow: "0 1px 2px rgba(0,0,0,0.8)",
                    }}
                  >
                    <PlayArrowIcon sx={{ fontSize: 14 }} />
                    {item.duration}
                  </Box>
                )}
                {/* Selection indicator */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 4,
                    right: 4,
                  }}
                >
                  {isSelected ? (
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        bgcolor: "#00a884",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "2px solid #fff",
                        boxShadow: "0 1px 4px rgba(0,0,0,0.4)",
                      }}
                    >
                      <Typography sx={{ color: "#fff", fontSize: 11, fontWeight: 700, lineHeight: 1 }}>
                        {order}
                      </Typography>
                    </Box>
                  ) : (
                    <Box
                      sx={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        border: "2px solid rgba(255,255,255,0.8)",
                        bgcolor: "transparent",
                        boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
                      }}
                    />
                  )}
                </Box>
                <Typography
                  sx={{
                    position: "absolute",
                    bottom: item.type === "video" ? 18 : 4,
                    left: 4,
                    color: alpha("#fff", 0.7),
                    fontSize: 10,
                    textShadow: "0 1px 2px rgba(0,0,0,0.8)",
                  }}
                >
                  {item.date}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* Bottom area */}
      {selectedIds.length > 0 && (
        <>
          {/* Selected strip */}
          <Box
            sx={{
              bgcolor: "#1f2c34",
              borderTop: `1px solid ${alpha("#8696a0", 0.2)}`,
              py: 1,
              px: 1,
              overflowX: "auto",
              display: "flex",
              gap: 1,
              alignItems: "center",
              flexShrink: 0,
            }}
          >
            {selectedItems.map((item, idx) => (
              <Box
                key={item.id}
                onClick={() => toggleSelect(item.id)}
                sx={{
                  position: "relative",
                  width: 52,
                  height: 52,
                  borderRadius: 1,
                  overflow: "hidden",
                  flexShrink: 0,
                  cursor: "pointer",
                  border: "2px solid #00a884",
                }}
              >
                <Box
                  component="img"
                  src={item.src}
                  alt=""
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: 2,
                    left: 2,
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    bgcolor: "#00a884",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography sx={{ color: "#fff", fontSize: 10, fontWeight: 700, lineHeight: 1 }}>
                    {idx + 1}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 18,
                    height: 18,
                    bgcolor: alpha("#000", 0.5),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderBottomLeftRadius: 4,
                  }}
                >
                  <CloseIcon sx={{ color: "#fff", fontSize: 12 }} />
                </Box>
              </Box>
            ))}
          </Box>

          {/* Caption + Send */}
          <Box
            sx={{
              bgcolor: "#1f2c34",
              px: 1,
              py: 1,
              display: "flex",
              alignItems: "center",
              gap: 1,
              borderTop: `1px solid ${alpha("#8696a0", 0.15)}`,
              flexShrink: 0,
              pb: "env(safe-area-inset-bottom, 8px)",
            }}
          >
            <TextField
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Add a caption..."
              variant="outlined"
              size="small"
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  bgcolor: "#2a3942",
                  borderRadius: 3,
                  color: "#e9edef",
                  "& fieldset": { border: "none" },
                  "& input::placeholder": { color: "#8696a0" },
                },
              }}
            />
            <Button
              onClick={handleSend}
              variant="contained"
              sx={{
                bgcolor: "#00a884",
                color: "#fff",
                borderRadius: "50%",
                minWidth: 48,
                width: 48,
                height: 48,
                p: 0,
                flexShrink: 0,
                "&:hover": { bgcolor: "#00c49a" },
              }}
            >
              <SendIcon sx={{ fontSize: 22 }} />
            </Button>
          </Box>
        </>
      )}

      {selectedIds.length === 0 && (
        <Box
          sx={{
            bgcolor: "#1f2c34",
            px: 2,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderTop: `1px solid ${alpha("#8696a0", 0.2)}`,
            flexShrink: 0,
            pb: "env(safe-area-inset-bottom, 12px)",
          }}
        >
          <Typography sx={{ color: "#8696a0", fontSize: 14 }}>
            Tap items to select
          </Typography>
        </Box>
      )}

      {/* Max selection toast */}
      {selectedIds.length >= MAX_SELECT && (
        <Box
          sx={{
            position: "absolute",
            bottom: 80,
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: alpha("#000", 0.75),
            color: "#fff",
            px: 3,
            py: 1,
            borderRadius: 4,
            zIndex: 50,
            fontSize: 13,
            whiteSpace: "nowrap",
          }}
        >
          You can only share {MAX_SELECT} items at a time
        </Box>
      )}

      {/* Album picker bottom sheet */}
      {albumSheetOpen && (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            bgcolor: alpha("#000", 0.5),
            zIndex: 100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
          onClick={() => setAlbumSheetOpen(false)}
        >
          <Box
            onClick={(e) => e.stopPropagation()}
            sx={{
              bgcolor: "#233138",
              borderRadius: "16px 16px 0 0",
              pb: "env(safe-area-inset-bottom, 16px)",
              maxHeight: "60dvh",
              overflowY: "auto",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                pt: 1.5,
                pb: 1,
              }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 4,
                  borderRadius: 2,
                  bgcolor: alpha("#8696a0", 0.4),
                }}
              />
            </Box>
            <Typography
              sx={{
                color: "#e9edef",
                fontWeight: 600,
                fontSize: 16,
                px: 2,
                pb: 1.5,
              }}
            >
              Select album
            </Typography>
            {ALBUMS.map((album) => (
              <Box
                key={album.id}
                onClick={() => handleAlbumSelect(album)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  px: 2,
                  py: 1.2,
                  cursor: "pointer",
                  bgcolor: activeAlbum.id === album.id ? alpha("#00a884", 0.1) : "transparent",
                  "&:hover": { bgcolor: alpha("#00a884", 0.08) },
                }}
              >
                <Box
                  component="img"
                  src={album.src}
                  alt={album.name}
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: 1,
                    objectFit: "cover",
                    flexShrink: 0,
                  }}
                />
                <Box sx={{ ml: 2, flex: 1 }}>
                  <Typography sx={{ color: "#e9edef", fontSize: 15, fontWeight: 500 }}>
                    {album.name}
                  </Typography>
                  <Typography sx={{ color: "#8696a0", fontSize: 12, mt: 0.2 }}>
                    {album.count} items
                  </Typography>
                </Box>
                {activeAlbum.id === album.id && (
                  <CheckCircleIcon sx={{ color: "#00a884", fontSize: 22 }} />
                )}
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}