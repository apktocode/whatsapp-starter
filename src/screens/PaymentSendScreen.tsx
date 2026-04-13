import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";
import EditNoteIcon from "@mui/icons-material/EditNote";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";

type Step = "pick" | "amount";

const recentContacts = [
  { name: "Rohan", avatar: "RM", color: "#1565C0" },
  { name: "Sneha", avatar: "SK", color: "#6A1B9A" },
  { name: "Anjali", avatar: "AJ", color: "#AD1457" },
  { name: "Dad", avatar: "DA", color: "#2E7D32" },
];

const contacts = [
  { letter: "A", items: [
    { name: "Anjali Joshi", upi: "anjali@oksbi", avatar: "AJ", color: "#AD1457" },
    { name: "Arjun Kumar", upi: "arjun@ybl", avatar: "AK", color: "#0277BD" },
  ]},
  { letter: "D", items: [
    { name: "Dad", upi: "9876543210@paytm", avatar: "DA", color: "#2E7D32" },
  ]},
  { letter: "P", items: [
    { name: "Pooja Singh", upi: "pooja@hdfc", avatar: "PS", color: "#C62828" },
  ]},
  { letter: "R", items: [
    { name: "Rohan Mehta", upi: "rohan@icici", avatar: "RM", color: "#1565C0" },
  ]},
  { letter: "S", items: [
    { name: "Sneha Kapoor", upi: "sneha@oksbi", avatar: "SK", color: "#6A1B9A" },
  ]},
];

const presetAmounts = ["100", "200", "500", "1000"];

export default function PaymentSendScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [step, setStep] = useState<Step>("pick");
  const [selectedContact, setSelectedContact] = useState<{ name: string; upi: string; avatar: string; color: string } | null>(null);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleSelectContact = (contact: { name: string; upi: string; avatar: string; color: string }) => {
    setSelectedContact(contact);
    setStep("amount");
  };

  const handleSelectRecent = (recent: { name: string; avatar: string; color: string }) => {
    const found = contacts.flatMap(g => g.items).find(c => c.avatar === recent.avatar) || {
      name: recent.name,
      upi: "pay@upi",
      avatar: recent.avatar,
      color: recent.color,
    };
    setSelectedContact(found);
    setStep("amount");
  };

  const numericAmount = parseFloat(amount.replace(/,/g, "")) || 0;
  const isValidAmount = numericAmount > 0 && numericAmount <= 12450;

  const filteredContacts = contacts.map(g => ({
    ...g,
    items: g.items.filter(
      c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.upi.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(g => g.items.length > 0);

  if (step === "amount" && selectedContact) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
        {/* Toolbar */}
        <Box sx={{ display: "flex", alignItems: "center", px: 1, py: 0.5, bgcolor: "#1F2C34", minHeight: 56, flexShrink: 0 }}>
          <IconButton onClick={() => setStep("pick")} sx={{ color: "#AEBAC1" }}>
            <ArrowBackIcon />
          </IconButton>
          <Avatar sx={{ width: 36, height: 36, bgcolor: selectedContact.color, ml: 1, fontSize: "0.8rem", fontWeight: 700 }}>
            {selectedContact.avatar}
          </Avatar>
          <Box sx={{ ml: 1.5 }}>
            <Typography variant="body1" sx={{ color: "#E9EDEF", fontWeight: 600, lineHeight: 1.2 }}>
              {selectedContact.name}
            </Typography>
            <Typography variant="caption" sx={{ color: "#8696A0" }}>
              {selectedContact.upi}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
          {/* Amount Input */}
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", pt: 5, pb: 3, px: 3 }}>
            <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, mb: 1 }}>
              <Typography variant="h3" sx={{ color: "#E9EDEF", fontWeight: 300 }}>{"₹"}</Typography>
              <Typography
                variant="h2"
                component="span"
                sx={{
                  color: amount ? "#E9EDEF" : alpha("#E9EDEF", 0.3),
                  fontWeight: 300,
                  minWidth: 80,
                  textAlign: "center",
                  fontSize: amount.length > 5 ? "2.5rem" : "3.5rem",
                }}
              >
                {amount || "0"}
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: "#8696A0" }}>
              Available balance: {"₹"}12,450.00
            </Typography>
            {numericAmount > 12450 && (
              <Typography variant="caption" sx={{ color: "#FF5252", mt: 0.5 }}>
                Insufficient balance
              </Typography>
            )}
          </Box>

          {/* Preset amounts */}
          <Box sx={{ display: "flex", gap: 1, justifyContent: "center", px: 2, mb: 3, flexWrap: "wrap" }}>
            {presetAmounts.map(p => (
              <Chip
                key={p}
                label={"₹" + p}
                onClick={() => setAmount(p)}
                sx={{
                  bgcolor: amount === p ? "#00A884" : "#1F2C34",
                  color: amount === p ? "#fff" : "#E9EDEF",
                  fontWeight: 600,
                  cursor: "pointer",
                  minHeight: 36,
                  border: "1px solid " + alpha("#00A884", 0.3),
                  "&:hover": { bgcolor: alpha("#00A884", 0.3) },
                }}
              />
            ))}
          </Box>

          {/* Note */}
          <Box sx={{ px: 2, mb: 2 }}>
            <Paper sx={{ bgcolor: "#1F2C34", borderRadius: 2, px: 2, py: 1, display: "flex", alignItems: "center", gap: 1 }}>
              <EditNoteIcon sx={{ color: "#8696A0", fontSize: 20 }} />
              <TextField
                fullWidth
                variant="standard"
                placeholder="Add a note (optional)"
                value={note}
                onChange={e => setNote(e.target.value.slice(0, 100))}
                InputProps={{
                  disableUnderline: true,
                  sx: { color: "#E9EDEF" },
                }}
                inputProps={{ maxLength: 100 }}
                sx={{ "& input::placeholder": { color: "#8696A0" } }}
              />
              <Typography variant="caption" sx={{ color: "#8696A0", whiteSpace: "nowrap" }}>
                {note.length}/100
              </Typography>
            </Paper>
          </Box>

          {/* Payment Method */}
          <Box sx={{ px: 2, mb: 2 }}>
            <Paper
              sx={{
                bgcolor: "#1F2C34",
                borderRadius: 2,
                px: 2,
                py: 1.5,
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                "&:hover": { bgcolor: alpha("#fff", 0.06) },
              }}
              onClick={() => {}}
            >
              <CreditCardIcon sx={{ color: "#8696A0", mr: 1.5, fontSize: 20 }} />
              <Box sx={{ flex: 1 }}>
                <Typography variant="body2" sx={{ color: "#E9EDEF", fontWeight: 500 }}>
                  HDFC Bank
                </Typography>
                <Typography variant="caption" sx={{ color: "#8696A0" }}>
                  Savings ••••4521
                </Typography>
              </Box>
              <SwapHorizIcon sx={{ color: "#8696A0", fontSize: 20 }} />
            </Paper>
          </Box>

          {/* Summary */}
          {isValidAmount && (
            <Box sx={{ px: 2, mb: 2 }}>
              <Paper sx={{ bgcolor: "#1F2C34", borderRadius: 2, px: 2, py: 1.5 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography variant="body2" sx={{ color: "#8696A0" }}>Sending to</Typography>
                  <Typography variant="body2" sx={{ color: "#E9EDEF", fontWeight: 600 }}>{selectedContact.name}</Typography>
                </Box>
                <Divider sx={{ borderColor: alpha("#fff", 0.08), my: 1 }} />
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography variant="body2" sx={{ color: "#8696A0" }}>Amount</Typography>
                  <Typography variant="body2" sx={{ color: "#E9EDEF", fontWeight: 600 }}>{"₹"}{numericAmount.toLocaleString("en-IN")}</Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="body2" sx={{ color: "#8696A0" }}>UPI charges</Typography>
                  <Typography variant="body2" sx={{ color: "#00A884", fontWeight: 600 }}>Free</Typography>
                </Box>
              </Paper>
            </Box>
          )}
        </Box>

        {/* Send Button */}
        <Box sx={{ px: 2, pb: 3, pt: 1, bgcolor: "#111B21", flexShrink: 0 }}>
          <Button
            fullWidth
            variant="contained"
            disabled={!isValidAmount}
            startIcon={<SendIcon />}
            onClick={() => navigate("payment-success")}
            sx={{
              bgcolor: "#00A884",
              color: "#fff",
              fontWeight: 700,
              py: 1.5,
              borderRadius: 3,
              fontSize: "1rem",
              "&:hover": { bgcolor: "#017A62" },
              "&.Mui-disabled": { bgcolor: alpha("#00A884", 0.3), color: alpha("#fff", 0.5) },
            }}
          >
            {isValidAmount ? "Pay " + "\u20B9" + numericAmount.toLocaleString("en-IN") : "Enter Amount"}
          </Button>
        </Box>
      </Box>
    );
  }

  // Step: pick contact
  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      {/* Toolbar */}
      <Box sx={{ display: "flex", alignItems: "center", px: 1, py: 0.5, bgcolor: "#1F2C34", minHeight: 56, flexShrink: 0 }}>
        <IconButton onClick={() => navigate("home")} sx={{ color: "#AEBAC1" }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ color: "#E9EDEF", fontWeight: 600, ml: 1 }}>
          Send Money
        </Typography>
      </Box>

      {/* Search */}
      <Box sx={{ px: 2, py: 1.5, bgcolor: "#1F2C34", flexShrink: 0 }}>
        <Paper sx={{ bgcolor: "#2A3942", borderRadius: 2, px: 2, py: 0.5, display: "flex", alignItems: "center", gap: 1 }}>
          <SearchIcon sx={{ color: "#8696A0", fontSize: 20 }} />
          <TextField
            fullWidth
            variant="standard"
            placeholder="Search name, UPI ID or number"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            InputProps={{ disableUnderline: true, sx: { color: "#E9EDEF" } }}
            sx={{ "& input::placeholder": { color: "#8696A0", fontSize: "0.9rem" } }}
          />
        </Paper>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Quick actions */}
        {!searchQuery && (
          <Box sx={{ px: 2, py: 1.5 }}>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Paper
                sx={{ flex: 1, bgcolor: "#1F2C34", borderRadius: 2, p: 1.5, display: "flex", alignItems: "center", gap: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.06) } }}
                onClick={() => {}}
              >
                <Box sx={{ width: 36, height: 36, borderRadius: "50%", bgcolor: alpha("#00A884", 0.15), display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <PersonIcon sx={{ color: "#00A884", fontSize: 20 }} />
                </Box>
                <Typography variant="body2" sx={{ color: "#E9EDEF", fontWeight: 500 }}>New Contact</Typography>
              </Paper>
              <Paper
                sx={{ flex: 1, bgcolor: "#1F2C34", borderRadius: 2, p: 1.5, display: "flex", alignItems: "center", gap: 1.5, cursor: "pointer", "&:hover": { bgcolor: alpha("#fff", 0.06) } }}
                onClick={() => {}}
              >
                <Box sx={{ width: 36, height: 36, borderRadius: "50%", bgcolor: alpha("#00A884", 0.15), display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <PhoneIcon sx={{ color: "#00A884", fontSize: 20 }} />
                </Box>
                <Typography variant="body2" sx={{ color: "#E9EDEF", fontWeight: 500 }}>Enter UPI ID</Typography>
              </Paper>
            </Box>
          </Box>
        )}

        {/* Recent */}
        {!searchQuery && (
          <Box sx={{ px: 2, mb: 1 }}>
            <Typography variant="caption" sx={{ color: "#8696A0", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>
              Recent
            </Typography>
            <Box sx={{ display: "flex", gap: 2, mt: 1.5, overflowX: "auto", pb: 1 }}>
              {recentContacts.map(r => (
                <Box
                  key={r.name}
                  sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5, cursor: "pointer", minWidth: 56 }}
                  onClick={() => handleSelectRecent(r)}
                >
                  <Avatar sx={{ width: 48, height: 48, bgcolor: r.color, fontWeight: 700, fontSize: "0.85rem" }}>
                    {r.avatar}
                  </Avatar>
                  <Typography variant="caption" sx={{ color: "#E9EDEF", fontSize: "0.7rem" }}>{r.name}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        <Divider sx={{ borderColor: alpha("#fff", 0.06), my: 1 }} />

        {/* Contact list */}
        <Box sx={{ px: 2 }}>
          {(searchQuery ? filteredContacts : contacts).map(group => (
            <Box key={group.letter} sx={{ mb: 1 }}>
              <Typography variant="caption" sx={{ color: "#00A884", fontWeight: 700, pl: 0.5 }}>
                {group.letter}
              </Typography>
              {group.items.map(contact => (
                <Box
                  key={contact.upi}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    py: 1.5,
                    cursor: "pointer",
                    borderRadius: 1,
                    px: 0.5,
                    "&:hover": { bgcolor: alpha("#fff", 0.04) },
                  }}
                  onClick={() => handleSelectContact(contact)}
                >
                  <Avatar sx={{ width: 44, height: 44, bgcolor: contact.color, fontWeight: 700, fontSize: "0.85rem", mr: 1.5 }}>
                    {contact.avatar}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ color: "#E9EDEF", fontWeight: 500 }}>{contact.name}</Typography>
                    <Typography variant="caption" sx={{ color: "#8696A0" }}>{contact.upi}</Typography>
                  </Box>
                  <CheckCircleIcon sx={{ color: alpha("#00A884", 0.4), fontSize: 18 }} />
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}