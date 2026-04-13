import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemText from "@mui/material/ListItemText";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

const CONTACTS = [
  { id: "1", name: "Aisha Mohammed", subtitle: "Hey there! I am using WhatsApp.", avatar: "https://picsum.photos/seed/aisha/80/80", initials: "AM" },
  { id: "2", name: "Carlos Rivera", subtitle: "+1 415 555 0132", avatar: "https://picsum.photos/seed/carlos/80/80", initials: "CR" },
  { id: "3", name: "David Kim", subtitle: "At the gym 💪", avatar: "https://picsum.photos/seed/david/80/80", initials: "DK" },
  { id: "4", name: "Emily Chen", subtitle: "At work", avatar: "https://picsum.photos/seed/emily/80/80", initials: "EC" },
  { id: "5", name: "Fatima Al-Hassan", subtitle: "Sleeping 😴", avatar: "https://picsum.photos/seed/fatima/80/80", initials: "FA" },
  { id: "6", name: "George Mensah", subtitle: "Hey there! I am using WhatsApp.", avatar: "https://picsum.photos/seed/george/80/80", initials: "GM" },
  { id: "7", name: "Hannah Schmidt", subtitle: "In a meeting", avatar: "https://picsum.photos/seed/hannah/80/80", initials: "HS" },
  { id: "8", name: "Ivan Petrov", subtitle: "+7 916 555 0198", avatar: "https://picsum.photos/seed/ivan/80/80", initials: "IP" },
  { id: "9", name: "James Okafor", subtitle: "Available", avatar: "https://picsum.photos/seed/james/80/80", initials: "JO" },
  { id: "10", name: "Keiko Tanaka", subtitle: "Do not disturb 🔕", avatar: "https://picsum.photos/seed/keiko/80/80", initials: "KT" },
  { id: "11", name: "Liam O'Brien", subtitle: "Hey there! I am using WhatsApp.", avatar: "https://picsum.photos/seed/liam/80/80", initials: "LO" },
  { id: "12", name: "Maria Gonzalez", subtitle: "Out for lunch 🍜", avatar: "https://picsum.photos/seed/maria/80/80", initials: "MG" },
  { id: "13", name: "Noah Williams", subtitle: "+1 212 555 0177", avatar: "https://picsum.photos/seed/noah/80/80", initials: "NW" },
  { id: "14", name: "Olivia Johnson", subtitle: "On vacation 🏖️", avatar: "https://picsum.photos/seed/olivia/80/80", initials: "OJ" },
  { id: "15", name: "Priya Nair", subtitle: "Busy", avatar: "https://picsum.photos/seed/priya/80/80", initials: "PN" },
  { id: "16", name: "Raj Patel", subtitle: "Hey there! I am using WhatsApp.", avatar: "https://picsum.photos/seed/raj/80/80", initials: "RP" },
  { id: "17", name: "Sofia Rossi", subtitle: "Ciao! 🇮🇹", avatar: "https://picsum.photos/seed/sofia/80/80", initials: "SR" },
  { id: "18", name: "Thomas Müller", subtitle: "Available", avatar: "https://picsum.photos/seed/thomas/80/80", initials: "TM" },
  { id: "19", name: "Uma Krishnan", subtitle: "Studying 📚", avatar: "https://picsum.photos/seed/uma/80/80", initials: "UK" },
  { id: "20", name: "Victor Osei", subtitle: "+233 24 555 0110", avatar: "https://picsum.photos/seed/victor/80/80", initials: "VO" },
  { id: "21", name: "Wendy Park", subtitle: "Hey there! I am using WhatsApp.", avatar: "https://picsum.photos/seed/wendy/80/80", initials: "WP" },
  { id: "22", name: "Xiao Lin", subtitle: "At the office", avatar: "https://picsum.photos/seed/xiao/80/80", initials: "XL" },
  { id: "23", name: "Yusuf Ibrahim", subtitle: "Driving 🚗", avatar: "https://picsum.photos/seed/yusuf/80/80", initials: "YI" },
  { id: "24", name: "Zara Ahmed", subtitle: "Available", avatar: "https://picsum.photos/seed/zara/80/80", initials: "ZA" },
];

function groupContactsByLetter(contacts: typeof CONTACTS) {
  const groups: Record<string, typeof CONTACTS> = {};
  contacts.forEach((c) => {
    const letter = c.name[0].toUpperCase();
    if (!groups[letter]) groups[letter] = [];
    groups[letter].push(c);
  });
  return groups;
}

export default function ContactsHubScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);

  const filtered = CONTACTS.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  const groups = groupContactsByLetter(filtered);
  const sortedLetters = Object.keys(groups).sort();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21", color: "#E9EDEF" }}>
      {/* Header */}
      <Box sx={{ bgcolor: "#202C33", px: 1, pt: 1, pb: 0.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", minHeight: 56 }}>
          <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "#E9EDEF", mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          {searching ? (
            <InputBase
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search contacts..."
              sx={{ flex: 1, color: "#E9EDEF", fontSize: 16 }}
            />
          ) : (
            <Typography sx={{ flex: 1, fontSize: 20, fontWeight: 600, color: "#E9EDEF" }}>
              Contacts
            </Typography>
          )}
          <IconButton
            onClick={() => {
              setSearching((s) => !s);
              if (searching) setQuery("");
            }}
            sx={{ color: "#E9EDEF" }}
          >
            <SearchIcon />
          </IconButton>
          <IconButton sx={{ color: "#E9EDEF" }}>
            <PersonAddIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Contact List */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {filtered.length === 0 ? (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "60%", gap: 2, px: 4 }}>
            <PersonAddIcon sx={{ fontSize: 64, color: "#8696A0" }} />
            <Typography sx={{ color: "#8696A0", textAlign: "center", fontSize: 16 }}>
              No contacts found. Invite your friends to WhatsApp!
            </Typography>
          </Box>
        ) : (
          <List disablePadding>
            {sortedLetters.map((letter) => (
              <Box key={letter}>
                {/* Section header */}
                <Box sx={{ px: 2, py: 0.5, bgcolor: "#111B21" }}>
                  <Typography sx={{ color: "#00A884", fontSize: 13, fontWeight: 600 }}>
                    {letter}
                  </Typography>
                </Box>
                {groups[letter].map((contact, idx) => (
                  <Box key={contact.id}>
                    <ListItem
                      onClick={() => navigate("ContactDetailScreen")}
                      sx={{
                        px: 2,
                        py: 1,
                        cursor: "pointer",
                        minHeight: 64,
                        "&:hover": { bgcolor: "#202C33" },
                        "&:active": { bgcolor: "#2A3942" },
                      }}
                    >
                      <ListItemAvatar sx={{ minWidth: 56 }}>
                        <Avatar
                          src={contact.avatar}
                          sx={{ width: 48, height: 48, bgcolor: "#00A884" }}
                        >
                          {contact.initials}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography
                            sx={{
                              color: "#E9EDEF",
                              fontSize: 16,
                              fontWeight: 400,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {contact.name}
                          </Typography>
                        }
                        secondary={
                          <Typography
                            sx={{
                              color: "#8696A0",
                              fontSize: 14,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {contact.subtitle}
                          </Typography>
                        }
                      />
                    </ListItem>
                    {idx < groups[letter].length - 1 && (
                      <Divider sx={{ ml: 9, borderColor: "#2A3942" }} />
                    )}
                  </Box>
                ))}
              </Box>
            ))}
          </List>
        )}
      </Box>
    </Box>
  );
}