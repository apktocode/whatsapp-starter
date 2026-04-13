import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import ShareIcon from "@mui/icons-material/Share";
import DeleteIcon from "@mui/icons-material/Delete";
import DownloadIcon from "@mui/icons-material/Download";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import LinkIcon from "@mui/icons-material/Link";
import CloseIcon from "@mui/icons-material/Close";

const MEDIA_SECTIONS = [
  {
    month: "November 2024",
    items: [
      { id: "m1", type: "photo", src: "https://picsum.photos/seed/beach/300/300", caption: "Beach sunset" },
      { id: "m2", type: "video", src: "https://picsum.photos/seed/kids/300/300", duration: "0:32", caption: "Kids playing" },
      { id: "m3", type: "photo", src: "https://picsum.photos/seed/cake/300/300", caption: "Birthday cake" },
      { id: "m4", type: "photo", src: "https://picsum.photos/seed/restaurant/300/300", caption: "Restaurant" },
      { id: "m5", type: "photo", src: "https://picsum.photos/seed/selfie/300/300", caption: "Group selfie" },
      { id: "m6", type: "video", src: "https://picsum.photos/seed/road/300/300", duration: "1:14", caption: "Road trip" },
    ],
  },
  {
    month: "October 2024",
    items: [
      { id: "m7", type: "photo", src: "https://picsum.photos/seed/hike/300/300", caption: "Hiking trail" },
      { id: "m8", type: "photo", src: "https://picsum.photos/seed/autumn/300/300", caption: "Autumn leaves" },
      { id: "m9", type: "photo", src: "https://picsum.photos/seed/coffee/300/300", caption: "Coffee shop" },
      { id: "m10", type: "video", src: "https://picsum.photos/seed/park/300/300", duration: "2:05", caption: "Park walk" },
      { id: "m11", type: "photo", src: "https://picsum.photos/seed/dinner/300/300", caption: "Dinner night" },
      { id: "m12", type: "photo", src: "https://picsum.photos/seed/sunset2/300/300", caption: "City sunset" },
    ],
  },
  {
    month: "September 2024",
    items: [
      { id: "m13", type: "photo", src: "https://picsum.photos/seed/nature/300/300", caption: "Nature walk" },
      { id: "m14", type: "video", src: "https://picsum.photos/seed/concert/300/300", duration: "0:45", caption: "Concert" },
      { id: "m15", type: "photo", src: "https://picsum.photos/seed/pet/300/300", caption: "Our dog" },
    ],
  },
];

const DOCS = [
  { id: "d1", name: "Project_Brief_Q4.pdf", size: "2.3 MB", date: "Nov 12" },
  { id: "d2", name: "Invoice_October_2024.pdf", size: "890 KB", date: "Oct 28" },
  { id: "d3", name: "Team_Roster.xlsx", size: "145 KB", date: "Oct 15" },
  { id: "d4", name: "Meeting_Notes_Sep.docx", size: "78 KB", date: "Sep 20" },
  { id: "d5", name: "Budget_2024.xlsx", size: "320 KB", date: "Sep 5" },
];

const LINKS = [
  { id: "l1", title: "How to make sourdough bread", domain: "cooking.nytimes.com", date: "Nov 10", src: "https://picsum.photos/seed/bread/60/60" },
  { id: "l2", title: "WhatsApp FAQ", domain: "faq.whatsapp.com", date: "Oct 30", src: "https://picsum.photos/seed/faq/60/60" },
  { id: "l3", title: "10 best hiking trails near you", domain: "alltrails.com", date: "Oct 18", src: "https://picsum.photos/seed/trails/60/60" },
  { id: "l4", title: "React 19 release notes", domain: "react.dev", date: "Sep 25", src: "https://picsum.photos/seed/react/60/60" },
];

export default function MediaGalleryScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isSelecting = selectedIds.length > 0;

  const allMediaItems = MEDIA_SECTIONS.flatMap((s) => s.items);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleLongPress = (id: string) => {
    if (!selectedIds.includes(id)) {
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  const handleSelectAll = () => {
    const allIds = allMediaItems.map((i) => i.id);
    setSelectedIds(allIds);
    setMenuOpen(false);
  };

  const handleDelete = () => {
    setDeleteDialogOpen(false);
    setSelectedIds([]);
  };

  const handleForward = () => {
    setSelectedIds([]);
  };

  const tabLabels = ["Media", "Docs", "Links", "Audio"];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111b21" }}>
      {/* Top Bar */}
      <Box
        sx={{
          bgcolor: "#1f2c34",
          pt: "env(safe-area-inset-top, 0px)",
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", px: 1, height: 56 }}>
          {isSelecting ? (
            <>
              <IconButton onClick={() => setSelectedIds([])} sx={{ color: "#00a884" }}>
                <CloseIcon />
              </IconButton>
              <Typography sx={{ flex: 1, color: "#e9edef", fontWeight: 500, fontSize: 18, ml: 1 }}>
                {selectedIds.length} selected
              </Typography>
              <IconButton onClick={handleForward} sx={{ color: "#aebac1" }}>
                <ShareIcon />
              </IconButton>
              <IconButton sx={{ color: "#aebac1" }}>
                <DownloadIcon />
              </IconButton>
              <IconButton onClick={() => setDeleteDialogOpen(true)} sx={{ color: "#aebac1" }}>
                <DeleteIcon />
              </IconButton>
            </>
          ) : (
            <>
              <IconButton onClick={() => navigate("ConversationScreen")} sx={{ color: "#aebac1" }}>
                <ArrowBackIcon />
              </IconButton>
              <Box sx={{ flex: 1, ml: 1 }}>
                <Typography sx={{ color: "#e9edef", fontWeight: 500, fontSize: 18 }}>
                  Sara Ahmed
                </Typography>
              </Box>
              {(activeTab === 1 || activeTab === 2) && (
                <IconButton sx={{ color: "#aebac1" }}>
                  <SearchIcon />
                </IconButton>
              )}
              <Box sx={{ position: "relative" }}>
                <IconButton onClick={() => setMenuOpen(!menuOpen)} sx={{ color: "#aebac1" }}>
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
                      boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
                      zIndex: 100,
                      minWidth: 160,
                      py: 0.5,
                    }}
                  >
                    <Box
                      onClick={handleSelectAll}
                      sx={{
                        px: 2,
                        py: 1.5,
                        cursor: "pointer",
                        "&:hover": { bgcolor: alpha("#00a884", 0.1) },
                      }}
                    >
                      <Typography sx={{ color: "#e9edef", fontSize: 15 }}>Select all</Typography>
                    </Box>
                  </Box>
                )}
              </Box>
            </>
          )}
        </Box>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onChange={(_, v) => setActiveTab(v)}
          variant="fullWidth"
          sx={{
            minHeight: 44,
            "& .MuiTab-root": { color: "#8696a0", minHeight: 44, fontSize: 13, fontWeight: 500, textTransform: "uppercase" },
            "& .Mui-selected": { color: "#00a884" },
            "& .MuiTabs-indicator": { bgcolor: "#00a884" },
          }}
        >
          {tabLabels.map((label) => (
            <Tab key={label} label={label} />
          ))}
        </Tabs>
      </Box>

      {/* Content */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {activeTab === 0 && (
          <Box>
            {MEDIA_SECTIONS.map((section) => (
              <Box key={section.month}>
                <Typography
                  sx={{
                    color: "#8696a0",
                    fontSize: 13,
                    fontWeight: 500,
                    px: 2,
                    py: 1,
                    bgcolor: "#111b21",
                    position: "sticky",
                    top: 0,
                    zIndex: 1,
                  }}
                >
                  {section.month}
                </Typography>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "2px",
                  }}
                >
                  {section.items.map((item) => {
                    const isSelected = selectedIds.includes(item.id);
                    return (
                      <Box
                        key={item.id}
                        onClick={() => {
                          if (isSelecting) {
                            toggleSelect(item.id);
                          } else {
                            navigate("MediaEditorScreen");
                          }
                        }}
                        onContextMenu={(e) => {
                          e.preventDefault();
                          handleLongPress(item.id);
                        }}
                        sx={{
                          position: "relative",
                          aspectRatio: "1",
                          overflow: "hidden",
                          cursor: "pointer",
                          bgcolor: "#1f2c34",
                        }}
                      >
                        <Box
                          component="img"
                          src={item.src}
                          alt={item.caption}
                          sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                            opacity: isSelected ? 0.7 : 1,
                          }}
                        />
                        {item.type === "video" && (
                          <>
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
                          </>
                        )}
                        {isSelecting && (
                          <Box sx={{ position: "absolute", top: 4, left: 4 }}>
                            {isSelected ? (
                              <CheckCircleIcon sx={{ color: "#00a884", fontSize: 24 }} />
                            ) : (
                              <RadioButtonUncheckedIcon sx={{ color: "#fff", fontSize: 24, filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.5))" }} />
                            )}
                          </Box>
                        )}
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            ))}
          </Box>
        )}

        {activeTab === 1 && (
          <Box>
            {DOCS.map((doc, idx) => (
              <Box key={doc.id}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    px: 2,
                    py: 1.5,
                    cursor: "pointer",
                    "&:active": { bgcolor: alpha("#00a884", 0.08) },
                    minHeight: 60,
                  }}
                  onClick={() => navigate("MediaEditorScreen")}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      bgcolor: alpha("#00a884", 0.15),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <InsertDriveFileIcon sx={{ color: "#00a884", fontSize: 22 }} />
                  </Box>
                  <Box sx={{ flex: 1, ml: 2, minWidth: 0 }}>
                    <Typography
                      sx={{ color: "#e9edef", fontSize: 15, fontWeight: 500 }}
                      noWrap
                    >
                      {doc.name}
                    </Typography>
                    <Typography sx={{ color: "#8696a0", fontSize: 12, mt: 0.3 }}>
                      {doc.size} · {doc.date}
                    </Typography>
                  </Box>
                </Box>
                {idx < DOCS.length - 1 && <Divider sx={{ borderColor: alpha("#8696a0", 0.15), ml: 8 }} />}
              </Box>
            ))}
          </Box>
        )}

        {activeTab === 2 && (
          <Box>
            {LINKS.map((link, idx) => (
              <Box key={link.id}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    px: 2,
                    py: 1.5,
                    cursor: "pointer",
                    "&:active": { bgcolor: alpha("#00a884", 0.08) },
                    minHeight: 60,
                  }}
                >
                  <Box
                    component="img"
                    src={link.src}
                    alt={link.title}
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 1,
                      objectFit: "cover",
                      flexShrink: 0,
                    }}
                  />
                  <Box sx={{ flex: 1, ml: 2, minWidth: 0 }}>
                    <Typography
                      sx={{ color: "#e9edef", fontSize: 14, fontWeight: 500, lineHeight: 1.3 }}
                    >
                      {link.title}
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 }}>
                      <LinkIcon sx={{ color: "#00a884", fontSize: 13 }} />
                      <Typography sx={{ color: "#8696a0", fontSize: 12 }} noWrap>
                        {link.domain}
                      </Typography>
                      <Typography sx={{ color: "#8696a0", fontSize: 12 }}>· {link.date}</Typography>
                    </Box>
                  </Box>
                </Box>
                {idx < LINKS.length - 1 && <Divider sx={{ borderColor: alpha("#8696a0", 0.15), ml: 8 }} />}
              </Box>
            ))}
          </Box>
        )}

        {activeTab === 3 && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: 300,
              color: "#8696a0",
            }}
          >
            <Typography sx={{ fontSize: 15, textAlign: "center" }}>
              No audio files shared yet
            </Typography>
          </Box>
        )}
      </Box>

      {/* Delete Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        PaperProps={{ sx: { bgcolor: "#233138", borderRadius: 2, mx: 2 } }}
      >
        <DialogTitle sx={{ color: "#e9edef", fontSize: 18 }}>
          Delete {selectedIds.length} {selectedIds.length === 1 ? "item" : "items"}?
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#8696a0", fontSize: 14 }}>
            {selectedIds.length === 1
              ? "This item will be deleted from your device."
              : `These ${selectedIds.length} items will be deleted from your device.`}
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
          onClick={() => setMenuOpen(false)}
          sx={{ position: "fixed", inset: 0, zIndex: 50 }}
        />
      )}
    </Box>
  );
}