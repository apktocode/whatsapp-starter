import { useState, useMemo } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";

const TOTAL_FOLLOWERS = 84321;

const ALL_FOLLOWERS = [
  { id: "1", name: "Sarah Mitchell", status: "Available", avatar: "https://picsum.photos/40/40?random=40" },
  { id: "2", name: "Sarah O.", status: "At work", avatar: "https://picsum.photos/40/40?random=41" },
  { id: "3", name: "Sarah Nguyen", status: "Busy", avatar: "https://picsum.photos/40/40?random=42" },
  { id: "4", name: "James Okonkwo", status: "Hey there! I am using WhatsApp.", avatar: "https://picsum.photos/40/40?random=43" },
  { id: "5", name: "Priya Sharma", status: "In a meeting", avatar: "https://picsum.photos/40/40?random=44" },
  { id: "6", name: "Marcus Chen", status: "Available", avatar: "https://picsum.photos/40/40?random=45" },
  { id: "7", name: "Aisha Williams", status: "Sleeping", avatar: "https://picsum.photos/40/40?random=46" },
  { id: "8", name: "Luca Ferrari", status: "Hey there! I am using WhatsApp.", avatar: "https://picsum.photos/40/40?random=47" },
  { id: "9", name: "Emily Johnson", status: "Available", avatar: "https://picsum.photos/40/40?random=48" },
  { id: "10", name: "Carlos Rivera", status: "At the gym", avatar: "https://picsum.photos/40/40?random=49" },
  { id: "11", name: "Yuki Tanaka", status: "Driving", avatar: "https://picsum.photos/40/40?random=50" },
  { id: "12", name: "Fatima Al-Hassan", status: "Available", avatar: "https://picsum.photos/40/40?random=51" },
];

export default function ChannelMembersSearchScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return ALL_FOLLOWERS;
    const q = query.toLowerCase();
    return ALL_FOLLOWERS.filter(
      (f) => f.name.toLowerCase().includes(q) || f.status.toLowerCase().includes(q)
    );
  }, [query]);

  const formatCount = (n: number) => n.toLocaleString();

  return (
    <Box sx={{ bgcolor: "#111B21", minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#1f2c34" }}>
        <Toolbar sx={{ gap: 1 }}>
          <IconButton onClick={() => navigate("ChannelInfoScreen")} sx={{ color: "#aebac1" }}>
            <ArrowBackIcon />
          </IconButton>
          <Box
            sx={{
              flex: 1,
              bgcolor: "#111B21",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              px: 1.5,
              py: 0.5,
              gap: 1,
            }}
          >
            <SearchIcon sx={{ color: "#8696a0", fontSize: 20 }} />
            <InputBase
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search followers"
              sx={{ flex: 1, color: "#e9edef", fontSize: "0.95rem" }}
              inputProps={{ "aria-label": "Search followers" }}
            />
            {query && (
              <IconButton size="small" onClick={() => setQuery("")} sx={{ color: "#8696a0", p: 0.3 }}>
                <CloseIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        {results.length === 0 ? (
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1.5,
              py: 6,
              px: 3,
            }}
          >
            <PeopleOutlineIcon sx={{ color: "#3b5960", fontSize: 52 }} />
            <Typography sx={{ color: "#8696a0", textAlign: "center" }}>
              No followers found for "{query}"
            </Typography>
          </Box>
        ) : (
          <List disablePadding sx={{ flex: 1 }}>
            {results.map((follower, i) => (
              <Box key={follower.id}>
                <ListItem
                  component="div"
                  onClick={() => navigate("ContactDetailScreen")}
                  sx={{
                    px: 2,
                    py: 1.2,
                    cursor: "pointer",
                    minHeight: 64,
                    "&:hover": { bgcolor: "#1f2c34" },
                  }}
                >
                  <Avatar src={follower.avatar} sx={{ width: 46, height: 46, mr: 2 }} />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ color: "#e9edef", fontWeight: 500, fontSize: "0.95rem" }}>
                      {follower.name}
                    </Typography>
                    <Typography sx={{ color: "#8696a0", fontSize: "0.82rem" }} noWrap>
                      {follower.status}
                    </Typography>
                  </Box>
                </ListItem>
                {i < results.length - 1 && <Divider sx={{ borderColor: "#2a3942", ml: 8 }} />}
              </Box>
            ))}
          </List>
        )}
      </Box>

      {/* Footer */}
      <Box
        sx={{
          px: 3,
          py: 1.5,
          bgcolor: "#1f2c34",
          borderTop: "1px solid #2a3942",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
        }}
      >
        <PeopleOutlineIcon sx={{ color: "#8696a0", fontSize: 18 }} />
        <Typography sx={{ color: "#8696a0", fontSize: "0.82rem" }}>
          {formatCount(TOTAL_FOLLOWERS)} followers
        </Typography>
        {TOTAL_FOLLOWERS > 5000 && (
          <Typography sx={{ color: "#3b5960", fontSize: "0.75rem", ml: 0.5 }}>
            · List may be limited
          </Typography>
        )}
      </Box>
    </Box>
  );
}