import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Fab from "@mui/material/Fab";
import Avatar from "@mui/material/Avatar";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import AddIcon from "@mui/icons-material/Add";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import CloseIcon from "@mui/icons-material/Close";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

const paymentMethods = [
  {
    id: "1",
    icon: "bank",
    label: "HDFC Bank",
    detail: "UPI: priya@hdfc",
    status: "Active",
  },
  {
    id: "2",
    icon: "card",
    label: "Visa ••••4821",
    detail: "Expires 09/26",
    status: "Active",
  },
];

const transactions = [
  {
    id: "1",
    name: "Rohan Mehta",
    amount: "₹1,200.00",
    date: "Today, 2:10 PM",
    type: "sent",
    status: "Completed",
    avatar: "RM",
    color: "#1565C0",
  },
  {
    id: "2",
    name: "Sneha Kapoor",
    amount: "₹350.00",
    date: "Yesterday",
    type: "received",
    status: "Completed",
    avatar: "SK",
    color: "#6A1B9A",
  },
  {
    id: "3",
    name: "Swiggy",
    amount: "₹480.00",
    date: "Dec 12",
    type: "sent",
    status: "Completed",
    avatar: "SW",
    color: "#E65100",
  },
];

export default function PaymentHomeScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [txExpanded, setTxExpanded] = useState(true);
  const [methodsExpanded, setMethodsExpanded] = useState(true);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21", overflow: "hidden" }}>
      {/* Toolbar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          py: 0.5,
          bgcolor: "#1F2C34",
          minHeight: 56,
          flexShrink: 0,
        }}
      >
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "#AEBAC1" }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flex: 1, color: "#E9EDEF", fontWeight: 600, ml: 1 }}>
          Payments
        </Typography>
        <IconButton onClick={() => navigate("PaymentSettingsScreen")} sx={{ color: "#AEBAC1" }}>
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Scrollable Content */}
      <Box sx={{ flex: 1, overflowY: "auto", pb: 10 }}>
        {/* Promotional Banner */}
        {!bannerDismissed && (
          <Box sx={{ px: 2, pt: 2 }}>
            <Paper
              sx={{
                bgcolor: "#1E3A5F",
                borderRadius: 3,
                p: 2,
                position: "relative",
                background: "linear-gradient(135deg, #1E3A5F 0%, #0D47A1 100%)",
              }}
            >
              <IconButton
                size="small"
                onClick={() => setBannerDismissed(true)}
                sx={{ position: "absolute", top: 4, right: 4, color: alpha("#fff", 0.7) }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
              <Typography variant="subtitle1" sx={{ color: "#E9EDEF", fontWeight: 700, pr: 3 }}>
                Send money with ease
              </Typography>
              <Typography variant="body2" sx={{ color: alpha("#E9EDEF", 0.75), mt: 0.5, mb: 1.5 }}>
                Link your UPI ID to get started with WhatsApp Pay
              </Typography>
              <Button
                variant="contained"
                size="small"
                onClick={() => navigate("PaymentSendScreen")}
                sx={{
                  bgcolor: "#00A884",
                  color: "#fff",
                  borderRadius: 5,
                  textTransform: "none",
                  fontWeight: 600,
                  "&:hover": { bgcolor: "#00896B" },
                }}
              >
                Get Started
              </Button>
            </Paper>
          </Box>
        )}

        {/* Payment Methods Section */}
        <Box sx={{ px: 2, pt: 2 }}>
          <Box
            sx={{ display: "flex", alignItems: "center", cursor: "pointer", mb: 1 }}
            onClick={() => setMethodsExpanded(!methodsExpanded)}
          >
            <Typography variant="subtitle2" sx={{ color: "#00A884", fontWeight: 700, flex: 1, textTransform: "uppercase", fontSize: "0.75rem", letterSpacing: 0.5 }}>
              Payment Methods
            </Typography>
            <IconButton size="small" sx={{ color: "#AEBAC1" }}>
              {methodsExpanded ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
            </IconButton>
          </Box>

          {methodsExpanded && (
            <Paper sx={{ bgcolor: "#1F2C34", borderRadius: 2, overflow: "hidden" }}>
              {paymentMethods.map((method, idx) => (
                <Box key={method.id}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      px: 2,
                      py: 1.5,
                      cursor: "pointer",
                      "&:hover": { bgcolor: alpha("#fff", 0.04) },
                      minHeight: 64,
                    }}
                    onClick={() => navigate("PaymentHomeScreen")}
                  >
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        bgcolor: "#00A884",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mr: 2,
                        flexShrink: 0,
                      }}
                    >
                      {method.icon === "bank" ? (
                        <AccountBalanceIcon sx={{ color: "#fff", fontSize: 20 }} />
                      ) : (
                        <CreditCardIcon sx={{ color: "#fff", fontSize: 20 }} />
                      )}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body1" sx={{ color: "#E9EDEF", fontWeight: 500 }}>
                        {method.label}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "#8696A0" }}>
                        {method.detail}
                      </Typography>
                    </Box>
                    <Chip
                      label={method.status}
                      size="small"
                      sx={{
                        bgcolor: alpha("#00A884", 0.2),
                        color: "#00A884",
                        fontWeight: 600,
                        fontSize: "0.7rem",
                        mr: 1,
                      }}
                    />
                    <ChevronRightIcon sx={{ color: "#8696A0", fontSize: 18 }} />
                  </Box>
                  {idx < paymentMethods.length - 1 && <Divider sx={{ borderColor: alpha("#fff", 0.08), ml: 7 }} />}
                </Box>
              ))}
            </Paper>
          )}
        </Box>

        {/* Recent Transactions Section */}
        <Box sx={{ px: 2, pt: 2.5 }}>
          <Box
            sx={{ display: "flex", alignItems: "center", cursor: "pointer", mb: 1 }}
            onClick={() => setTxExpanded(!txExpanded)}
          >
            <Typography variant="subtitle2" sx={{ color: "#00A884", fontWeight: 700, flex: 1, textTransform: "uppercase", fontSize: "0.75rem", letterSpacing: 0.5 }}>
              Recent Transactions ({transactions.length})
            </Typography>
            <IconButton size="small" sx={{ color: "#AEBAC1" }}>
              {txExpanded ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
            </IconButton>
          </Box>

          {txExpanded && (
            <Paper sx={{ bgcolor: "#1F2C34", borderRadius: 2, overflow: "hidden" }}>
              {transactions.map((tx, idx) => (
                <Box key={tx.id}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      px: 2,
                      py: 1.5,
                      cursor: "pointer",
                      "&:hover": { bgcolor: alpha("#fff", 0.04) },
                      minHeight: 64,
                    }}
                    onClick={() => navigate("PaymentTransactionScreen")}
                  >
                    <Avatar
                      sx={{ width: 40, height: 40, bgcolor: tx.color, mr: 2, flexShrink: 0, fontSize: "0.85rem", fontWeight: 700 }}
                    >
                      {tx.avatar}
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="body1" sx={{ color: "#E9EDEF", fontWeight: 500 }} noWrap>
                        {tx.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "#8696A0" }}>
                        {tx.date}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: "right", flexShrink: 0 }}>
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.5 }}>
                        {tx.type === "sent" ? (
                          <ArrowUpwardIcon sx={{ fontSize: 14, color: "#FF8C69" }} />
                        ) : (
                          <ArrowDownwardIcon sx={{ fontSize: 14, color: "#00A884" }} />
                        )}
                        <Typography
                          variant="body2"
                          sx={{ color: tx.type === "sent" ? "#FF8C69" : "#00A884", fontWeight: 600 }}
                        >
                          {tx.amount}
                        </Typography>
                      </Box>
                      <Typography variant="caption" sx={{ color: "#8696A0" }}>
                        {tx.status}
                      </Typography>
                    </Box>
                  </Box>
                  {idx < transactions.length - 1 && <Divider sx={{ borderColor: alpha("#fff", 0.08), ml: 7 }} />}
                </Box>
              ))}

              {/* See All */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  py: 1.5,
                  cursor: "pointer",
                  borderTop: `1px solid ${alpha("#fff", 0.08)}`,
                  "&:hover": { bgcolor: alpha("#fff", 0.04) },
                }}
                onClick={() => navigate("PaymentTransactionScreen")}
              >
                <Typography variant="body2" sx={{ color: "#00A884", fontWeight: 600 }}>
                  See all transactions
                </Typography>
                <ChevronRightIcon sx={{ color: "#00A884", fontSize: 18, ml: 0.5 }} />
              </Box>
            </Paper>
          )}
        </Box>

        {/* Pending Requests */}
        <Box sx={{ px: 2, pt: 2.5 }}>
          <Paper sx={{ bgcolor: "#1F2C34", borderRadius: 2, overflow: "hidden" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                px: 2,
                py: 2,
                cursor: "pointer",
                "&:hover": { bgcolor: alpha("#fff", 0.04) },
              }}
              onClick={() => navigate("PaymentHomeScreen")}
            >
              <Box sx={{ flex: 1 }}>
                <Typography variant="body1" sx={{ color: "#E9EDEF", fontWeight: 500 }}>
                  Pending Requests
                </Typography>
                <Typography variant="caption" sx={{ color: "#8696A0" }}>
                  You have 1 pending request
                </Typography>
              </Box>
              <Chip
                label="1"
                size="small"
                sx={{ bgcolor: "#00A884", color: "#fff", fontWeight: 700, mr: 1, minWidth: 24, height: 24 }}
              />
              <ChevronRightIcon sx={{ color: "#8696A0", fontSize: 18 }} />
            </Box>
          </Paper>
        </Box>

        {/* Help */}
        <Box sx={{ px: 2, pt: 2 }}>
          <Button
            fullWidth
            variant="text"
            onClick={() => navigate("HelpCenterScreen")}
            sx={{ color: "#8696A0", textTransform: "none", py: 1, justifyContent: "center" }}
          >
            Get help with payments
          </Button>
        </Box>
      </Box>

      {/* FAB */}
      <Fab
        variant="extended"
        onClick={() => navigate("PaymentSendScreen")}
        sx={{
          position: "fixed",
          bottom: 24,
          right: 20,
          bgcolor: "#00A884",
          color: "#fff",
          fontWeight: 700,
          textTransform: "none",
          fontSize: "0.95rem",
          boxShadow: "0 4px 16px rgba(0,168,132,0.4)",
          "&:hover": { bgcolor: "#00896B" },
          zIndex: 10,
          pr: 2.5,
        }}
      >
        <AddIcon sx={{ mr: 1 }} />
        New Payment
      </Fab>
    </Box>
  );
}