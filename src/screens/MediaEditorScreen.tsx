import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Slider from "@mui/material/Slider";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import ShareIcon from "@mui/icons-material/Share";
import DownloadIcon from "@mui/icons-material/Download";
import DeleteIcon from "@mui/icons-material/Delete";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

const GALLERY_ITEMS = [
  {
    id: "m1",
    type: "photo",
    src: "https://picsum.photos/seed/beach/800/600",
    sender: "Sara Ahmed",
    date: "Nov 12, 2024, 3:45 PM",
    index: 3,
    total: 47,
  },
  {
    id: "m2",
    type: "photo",
    src: "https://picsum.photos/seed/selfie/800/600",
    sender: "Sara Ahmed",
    date: "Nov 12, 2024, 3:30 PM",
    index: 2,
    total: 47,
  },
  {
    id: "m3",
    type: "video",
    src: "https://picsum.photos/seed/kids/800/600",
    sender: "You",
    date: "Nov 12, 2024, 4:10 PM",
    duration: "0:32",
    index: 4,
    total: 47,
  },
];

export default function MediaEditorScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [barsVisible, setBarsVisible] = useState(true);
  const [muted, setMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(30);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [downloadToast, setDownloadToast] = useState(false);

  const item = GALLERY_ITEMS[currentIndex];

  const goNext = () => {
    if (currentIndex < GALLERY_ITEMS.length - 1) setCurrentIndex((p) => p + 1);
  };

  const goPrev = () => {
    if (currentIndex > 0) setCurrentIndex((p) => p - 1);
  };

  const handleDownload = () => {
    setDownloadToast(true);
    setTimeout(() => setDownloadToast(false), 2000);
  };

  const handleDelete = () => {
    setDeleteDialogOpen(false);
    if (currentIndex < GALLERY_ITEMS.length - 1) {
      setCurrentIndex((p) => p);
    } else if (currentIndex > 0) {
      setCurrentIndex((p) => p - 1);
    } else {
      navigate("MediaGalleryScreen");
    }
  };

  return (
    <Box
      sx={{
        height: "100dvh",
        bgcolor: "#000",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
      onClick={() => {
        if (!menuOpen) setBarsVisible((v) => !v);
      }}
    >
      {/* Media */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          component="img"
          src={item.src}
          alt="media"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            userSelect: "none",
          }}
        />
        {item.type === "video" && !isPlaying && (
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 64,
              height: 64,
              borderRadius: "50%",
              bgcolor: alpha("#000", 0.5),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying(true);
            }}
          >
            <PlayArrowIcon sx={{ color: "#fff", fontSize: 36 }} />
          </Box>
        )}
      </Box>

      {/* Navigation arrows */}
      {currentIndex > 0 && (
        <Box
          sx={{
            position: "absolute",
            left: 8,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 10,
          }}
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              bgcolor: alpha("#000", 0.45),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <NavigateBeforeIcon sx={{ color: "#fff" }} />
          </Box>
        </Box>
      )}
      {currentIndex < GALLERY_ITEMS.length - 1 && (
        <Box
          sx={{
            position: "absolute",
            right: 8,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 10,
          }}
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              bgcolor: alpha("#000", 0.45),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <NavigateNextIcon sx={{ color: "#fff" }} />
          </Box>
        </Box>
      )}

      {/* Top Bar */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%)",
          pt: "env(safe-area-inset-top, 0px)",
          zIndex: 20,
          transition: "opacity 0.2s",
          opacity: barsVisible ? 1 : 0,
          pointerEvents: barsVisible ? "all" : "none",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Box sx={{ display: "flex", alignItems: "center", px: 1, height: 56 }}>
          <IconButton onClick={() => navigate("MediaGalleryScreen")} sx={{ color: "#fff" }}>
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ flex: 1, ml: 1 }}>
            <Typography sx={{ color: "#fff", fontWeight: 500, fontSize: 16, lineHeight: 1.2 }}>
              {item.sender}
            </Typography>
            <Typography sx={{ color: alpha("#fff", 0.7), fontSize: 12 }}>
              {item.date}
            </Typography>
          </Box>
          <IconButton sx={{ color: "#fff" }}>
            <StarBorderIcon />
          </IconButton>
          <Box sx={{ position: "relative" }}>
            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((v) => !v);
              }}
              sx={{ color: "#fff" }}
            >
              <MoreVertIcon />
            </IconButton>
            {menuOpen && (
              <Box
                sx={{
                  position: "absolute",
                  top: 44,
                  right: 0,
                  bgcolor: "#233138",
                  borderRadius: 1,
                  boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
                  zIndex: 100,
                  minWidth: 160,
                  py: 0.5,
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {[
                  { label: "Forward", action: () => { setMenuOpen(false); } },
                  { label: "Info", action: () => { navigate("ContactDetailScreen"); setMenuOpen(false); } },
                  { label: "Delete", action: () => { setMenuOpen(false); setDeleteDialogOpen(true); } },
                ].map((opt) => (
                  <Box
                    key={opt.label}
                    onClick={opt.action}
                    sx={{
                      px: 2,
                      py: 1.5,
                      cursor: "pointer",
                      "&:hover": { bgcolor: alpha("#00a884", 0.1) },
                    }}
                  >
                    <Typography sx={{ color: "#e9edef", fontSize: 15 }}>{opt.label}</Typography>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      {/* Bottom Bar */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)",
          pb: "env(safe-area-inset-bottom, 16px)",
          zIndex: 20,
          transition: "opacity 0.2s",
          opacity: barsVisible ? 1 : 0,
          pointerEvents: barsVisible ? "all" : "none",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Video controls */}
        {item.type === "video" && (
          <Box sx={{ px: 2, mb: 1 }}>
            <Slider
              value={videoProgress}
              onChange={(_, v) => setVideoProgress(v as number)}
              size="small"
              sx={{
                color: "#00a884",
                "& .MuiSlider-rail": { bgcolor: alpha("#fff", 0.3) },
                "& .MuiSlider-track": { bgcolor: "#00a884" },
                "& .MuiSlider-thumb": { width: 14, height: 14, bgcolor: "#00a884" },
                py: 1,
              }}
            />
            <Box sx={{ display: "flex", justifyContent: "space-between", mt: -0.5 }}>
              <Typography sx={{ color: alpha("#fff", 0.7), fontSize: 11 }}>0:{String(Math.round(videoProgress * 0.32)).padStart(2, "0")}</Typography>
              <Typography sx={{ color: alpha("#fff", 0.7), fontSize: 11 }}>0:32</Typography>
            </Box>
          </Box>
        )}

        <Box sx={{ display: "flex", alignItems: "center", px: 2, py: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flex: 1,
            }}
          >
            <Box
              onClick={() => {}}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                cursor: "pointer",
                minWidth: 48,
              }}
            >
              <IconButton sx={{ color: "#fff", p: 0.5 }}>
                <ShareIcon sx={{ fontSize: 22 }} />
              </IconButton>
              <Typography sx={{ color: alpha("#fff", 0.7), fontSize: 11 }}>Forward</Typography>
            </Box>
            <Box
              onClick={handleDownload}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                cursor: "pointer",
                minWidth: 48,
              }}
            >
              <IconButton sx={{ color: "#fff", p: 0.5 }}>
                <DownloadIcon sx={{ fontSize: 22 }} />
              </IconButton>
              <Typography sx={{ color: alpha("#fff", 0.7), fontSize: 11 }}>Save</Typography>
            </Box>
            <Box
              onClick={() => setDeleteDialogOpen(true)}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                cursor: "pointer",
                minWidth: 48,
              }}
            >
              <IconButton sx={{ color: "#fff", p: 0.5 }}>
                <DeleteIcon sx={{ fontSize: 22 }} />
              </IconButton>
              <Typography sx={{ color: alpha("#fff", 0.7), fontSize: 11 }}>Delete</Typography>
            </Box>
            <Box
              onClick={() => navigate("ContactDetailScreen")}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                cursor: "pointer",
                minWidth: 48,
              }}
            >
              <IconButton sx={{ color: "#fff", p: 0.5 }}>
                <InfoOutlinedIcon sx={{ fontSize: 22 }} />
              </IconButton>
              <Typography sx={{ color: alpha("#fff", 0.7), fontSize: 11 }}>Info</Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Typography
              sx={{
                color: alpha("#fff", 0.85),
                fontSize: 13,
                fontWeight: 500,
                bgcolor: alpha("#000", 0.4),
                px: 1.5,
                py: 0.3,
                borderRadius: 10,
              }}
            >
              {item.index} / {item.total}
            </Typography>
            {item.type === "video" && (
              <IconButton
                onClick={() => setMuted((v) => !v)}
                sx={{ color: "#fff", mt: 0.5, p: 0.5 }}
              >
                {muted ? <VolumeOffIcon sx={{ fontSize: 20 }} /> : <VolumeUpIcon sx={{ fontSize: 20 }} />}
              </IconButton>
            )}
          </Box>
        </Box>
      </Box>

      {/* Download toast */}
      {downloadToast && (
        <Box
          sx={{
            position: "absolute",
            bottom: 100,
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: alpha("#000", 0.75),
            color: "#fff",
            px: 3,
            py: 1,
            borderRadius: 4,
            zIndex: 50,
            fontSize: 14,
            whiteSpace: "nowrap",
          }}
        >
          Saved to device
        </Box>
      )}

      {/* Delete Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        PaperProps={{ sx: { bgcolor: "#233138", borderRadius: 2, mx: 2 } }}
        onClick={(e) => e.stopPropagation()}
      >
        <DialogTitle sx={{ color: "#e9edef", fontSize: 18 }}>Delete media?</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#8696a0", fontSize: 14 }}>
            This item will be deleted from your device.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2 }}>
          <Button onClick={() => setDeleteDialogOpen(false)} sx={{ color: "#00a884" }}>
            Cancel
          </Button>
          <Button onClick={handleDelete} sx={{ color: "#ef5350" }}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Menu backdrop */}
      {menuOpen && (
        <Box
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen(false);
          }}
          sx={{ position: "fixed", inset: 0, zIndex: 15 }}
        />
      )}
    </Box>
  );
}