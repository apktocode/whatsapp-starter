import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import InputBase from "@mui/material/InputBase";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import Fab from "@mui/material/Fab";
import Checkbox from "@mui/material/Checkbox";
import Button from "@mui/material/Button";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { alpha } from "@mui/material/styles";

const ALL_CONTACTS = [
  { id: "1", name: "Ana Lima", phone: "+55 11 97654-3210", photo: "https://picsum.photos/seed/ana/100/100", alreadyInGroup: false },
  { id: "2", name: "Bruno Costa", phone: "+55 11 96543-2109", photo: "https://picsum.photos/seed/bruno/100/100", alreadyInGroup: false },
  { id: "3", name: "Carlos Rivera", phone: "+55 11 95432-1098", photo: "https://picsum.photos/seed/carlos/100/100", alreadyInGroup: true },
  { id: "4", name: "Diana Ferreira", phone: "+55 21 94321-0987", photo: "https://picsum.photos/seed/diana/100/100", alreadyInGroup: false },
  { id: "5", name: "Eduardo Santos", phone: "+55 21 93210-9876", photo: "https://picsum.photos/seed/edu/100/100", alreadyInGroup: false },
  { id: "6", name: "Fernanda Oliveira", phone: "+55 31 92109-8765", photo: "https://picsum.photos/seed/fernanda/100/100", alreadyInGroup: false },
  { id: "7", name: "Gabriel Martins", phone: "+55 31 91098-7654", photo: "https://picsum.photos/seed/gabriel/100/100", alreadyInGroup: false },
  { id: "8", name: "Helena Costa", phone: "+55 41 90987-6543", photo: "https://picsum.photos/seed/helena/100/100", alreadyInGroup: false },
];

type Step = "participants" | "info";

export default function CreateGroupScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [step, setStep] = useState<Step>("participants");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [groupName, setGroupName] = useState("");

  const filteredContacts = ALL_CONTACTS.filter(
    (c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.phone.includes(searchQuery)
  );

  const selectedContacts = ALL_CONTACTS.filter((c) => selectedIds.includes(c.id));

  const toggleContact = (id: string) => {
    if (ALL_CONTACTS.find((c) => c.id === id)?.alreadyInGroup) return;
    setSelectedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const removeChip = (id: string) => {
    setSelectedIds((prev) => prev.filter((x) => x !== id));
  };

  const handleCreate = () => {
    navigate("GroupInfoScreen");
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "background.default" }}>
      {/* App Bar */}
      <Box sx={{ bgcolor: "#1F2C34", pt: "env(safe-area-inset-top)", position: "sticky", top: 0, zIndex: 100 }}>
        <Box sx={{ display: "flex", alignItems: "center", px: 1, py: 0.5, minHeight: 56 }}>
          <IconButton onClick={() => step === "info" ? setStep("participants") : navigate("HomeScreen")} sx={{ color: "text.primary" }}>
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ flex: 1, ml: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
              {step === "participants" ? "Add participants" : "New group"}
            </Typography>
            {step === "participants" && (
              <Typography variant="caption" sx={{ color: alpha("#fff", 0.6) }}>
                {selectedIds.length > 0 ? `${selectedIds.length} of 1024 selected` : "Select contacts"}
              </Typography>
            )}
          </Box>
        </Box>

        {/* Chips + Search (participants step) */}
        {step === "participants" && (
          <Box sx={{ px: 1, pb: 1 }}>
            {selectedContacts.length > 0 && (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 1, px: 1 }}>
                {selectedContacts.map((c) => (
                  <Chip
                    key={c.id}
                    avatar={<Avatar src={c.photo} sx={{ width: 24, height: 24 }} />}
                    label={c.name.split(" ")[0]}
                    onDelete={() => removeChip(c.id)}
                    deleteIcon={<CloseIcon sx={{ fontSize: 14 }} />}
                    size="small"
                    sx={{ bgcolor: alpha("#00A884", 0.2), color: "#fff", "& .MuiChip-deleteIcon": { color: alpha("#fff", 0.6) } }}
                  />
                ))}
              </Box>
            )}
            <Box sx={{ display: "flex", alignItems: "center", bgcolor: alpha("#fff", 0.08), borderRadius: 2, px: 1.5, py: 0.5 }}>
              <SearchIcon sx={{ color: alpha("#fff", 0.5), mr: 1, fontSize: 20 }} />
              <InputBase
                placeholder="Search contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ color: "#fff", fontSize: 15, flex: 1 }}
              />
              {searchQuery && (
                <IconButton size="small" onClick={() => setSearchQuery("")} sx={{ color: alpha("#fff", 0.5) }}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          </Box>
        )}
      </Box>

      {step === "participants" ? (
        <>
          <Box sx={{ flex: 1, overflowY: "auto" }}>
            <List disablePadding>
              {filteredContacts.map((contact, index) => {
                const selected = selectedIds.includes(contact.id);
                return (
                  <React.Fragment key={contact.id}>
                    <ListItem
                      onClick={() => toggleContact(contact.id)}
                      sx={{
                        px: 2,
                        py: 1,
                        cursor: contact.alreadyInGroup ? "default" : "pointer",
                        "&:hover": { bgcolor: contact.alreadyInGroup ? "transparent" : alpha("#fff", 0.05) },
                        opacity: contact.alreadyInGroup ? 0.5 : 1,
                        gap: 2,
                      }}
                    >
                      <Box sx={{ position: "relative" }}>
                        <Avatar src={contact.photo} sx={{ width: 46, height: 46 }} />
                        {selected && (
                          <Box sx={{
                            position: "absolute", inset: 0, borderRadius: "50%",
                            bgcolor: "#00A884", display: "flex", alignItems: "center", justifyContent: "center"
                          }}>
                            <CheckIcon sx={{ color: "#fff", fontSize: 22 }} />
                          </Box>
                        )}
                      </Box>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {contact.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: alpha("#fff", 0.5) }}>
                          {contact.alreadyInGroup ? "Already in group" : contact.phone}
                        </Typography>
                      </Box>
                    </ListItem>
                    {index < filteredContacts.length - 1 && <Divider sx={{ ml: 9, borderColor: alpha("#fff", 0.08) }} />}
                  </React.Fragment>
                );
              })}
            </List>
          </Box>

          {selectedIds.length > 0 && (
            <Box sx={{ position: "fixed", bottom: 24, right: 24 }}>
              <Fab
                onClick={() => setStep("info")}
                sx={{ bgcolor: "#00A884", color: "#fff", "&:hover": { bgcolor: "#009672" }, width: 56, height: 56 }}
              >
                <ArrowForwardIcon />
              </Fab>
            </Box>
          )}
        </>
      ) : (
        /* Group info step */
        <Box sx={{ flex: 1, overflowY: "auto" }}>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", pt: 4, pb: 3, px: 3, gap: 2 }}>
            <Box sx={{
              width: 96, height: 96, borderRadius: "50%",
              bgcolor: alpha("#00A884", 0.15),
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", border: `2px dashed ${alpha("#00A884", 0.5)}`
            }}>
              <CameraAltIcon sx={{ color: "#00A884", fontSize: 36 }} />
            </Box>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.5) }}>
              Add group icon (optional)
            </Typography>
          </Box>

          <Box sx={{ px: 3, pb: 2 }}>
            <Typography variant="caption" sx={{ color: "#00A884", fontWeight: 600, display: "block", mb: 0.5 }}>
              Group name (required)
            </Typography>
            <TextField
              fullWidth
              placeholder="Enter group name..."
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              inputProps={{ maxLength: 100 }}
              variant="standard"
              sx={{
                "& .MuiInput-root": { color: "#fff" },
                "& .MuiInput-underline:before": { borderColor: alpha("#fff", 0.3) },
                "& .MuiInput-underline:after": { borderColor: "#00A884" }
              }}
            />
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.4), float: "right", mt: 0.5 }}>
              {groupName.length} / 100
            </Typography>
          </Box>

          <Divider sx={{ borderColor: alpha("#fff", 0.08), mt: 2 }} />

          <Box sx={{ px: 3, pt: 2 }}>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.5), fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>
              Participants: {selectedContacts.length}
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1.5 }}>
              {selectedContacts.map((c) => (
                <Chip
                  key={c.id}
                  avatar={<Avatar src={c.photo} sx={{ width: 28, height: 28 }} />}
                  label={c.name.split(" ")[0]}
                  onDelete={() => removeChip(c.id)}
                  deleteIcon={<CloseIcon sx={{ fontSize: 14 }} />}
                  sx={{ bgcolor: alpha("#fff", 0.08), color: "#fff", "& .MuiChip-deleteIcon": { color: alpha("#fff", 0.5) } }}
                />
              ))}
            </Box>
          </Box>

          <Box sx={{ px: 3, mt: 4, mb: 3 }}>
            <Button
              fullWidth
              variant="contained"
              disabled={!groupName.trim()}
              onClick={handleCreate}
              sx={{
                bgcolor: "#00A884",
                color: "#fff",
                py: 1.5,
                borderRadius: 3,
                fontWeight: 700,
                fontSize: 16,
                "&:hover": { bgcolor: "#009672" },
                "&.Mui-disabled": { bgcolor: alpha("#00A884", 0.3), color: alpha("#fff", 0.4) }
              }}
            >
              Create Group
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
}