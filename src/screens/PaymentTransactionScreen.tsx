import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import PendingIcon from "@mui/icons-material/Pending";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import ShareIcon from "@mui/icons-material/Share";
import ReplayIcon from "@mui/icons-material/Replay";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

type TransactionStatus = "Completed" | "Failed" | "Pending" | "Refunded";

interface Transaction {
  id: string;
  name: string;
  avatar: string;
  color: string;
  amount: string;
  date: string;
  time: string;
  type: "sent" | "received";
  status: TransactionStatus;
  upi: string;
  txnRef: string;
  utrNo: string;
  paymentMethod: string;
}

const transactions: Transaction[] = [
  {
    id: "1",
    name: "Rahul Singh",
    avatar: "RS",
    color: "#1565C0",
    amount: "₹2,500.00",
    date: "Today",
    time: "6:15 PM",
    type: "sent",
    status: "Completed",
    upi: "rahul@icici",
    txnRef: "TXN202412141815001",
    utrNo: "412141236587",
    paymentMethod: "HDFC Bank · priya@hdfc",
  },
  {
    id: "2",
    name: "Pooja Krishnan",
    avatar: "PK",
    color: "#6A1B9A",
    amount: "₹180.00",
    date: "Today",
    time: "1:44 PM",
    type: "received",
    status: "Completed",
    upi: "pooja@oksbi",
    txnRef: "TXN202412141344002",
    utrNo: "412141236588",
    paymentMethod: "HDFC Bank · priya@hdfc",
  },
  {
    id: "3",
    name: "Domino's Pizza",
    avatar: "DP",
    color: "#C62828",
    amount: "₹649.00",
    date: "Dec 13, 2024",
    time: "8:22 PM",
    type: "sent",
    status: "Completed",
    upi: "dominos@rzrpay",
    txnRef: "TXN202412132022003",
    utrNo: "312132236589",
    paymentMethod: "HDFC Bank · priya@hdfc",
  },
  {
    id: "4",
    name: "Anjali Joshi",
    avatar: "AJ",
    color: "#AD1457",
    amount: "₹500.00",
    date: "Dec 13, 2024",
    time: "3:05 PM",
    type: "sent",
    status: "Failed",
    upi: "anjali@oksbi",
    txnRef: "TXN202412131505004",
    utrNo: "—",
    paymentMethod: "HDFC Bank · priya@hdfc",
  },
  {
    id: "5",
    name: "Siddharth M.",
    avatar: "SM",
    color: "#00695C",
    amount: "₹1,000.00",
    date: "Dec 10, 2024",
    time: "11:00 AM",
    type: "received",
    status: "Completed",
    upi: "siddharth@ybl",
    txnRef: "TXN202412101100005",
    utrNo: "101023236590",
    paymentMethod: "HDFC Bank · priya@hdfc",
  },
  {
    id: "6",
    name: "Rohan Mehta",
    avatar: "RM",
    color: "#1565C0",
    amount: "₹1,200.00",
    date: "Dec 12, 2024",
    time: "2:10 PM",
    type: "sent",
    status: "Completed",
    upi: "rohan@icici",
    txnRef: "TXN202412122010006",
    utrNo: "121023236591",
    paymentMethod: "HDFC Bank · priya@hdfc",
  },
];

const dateGroups = [
  { label: "Today", ids: ["1", "2"] },
  { label: "December 13, 2024", ids: ["3", "4"] },
  { label: "December 10, 2024", ids: ["5"] },
];

const getStatusColor = (status: TransactionStatus) => {
  switch (status) {
    case "Completed": return "#00A884";
    case "Failed": return "#FF5252";
    case "Pending": return "#FFB300";
    case "Refunded": return "#29B6F6";
    default: return "#8696A0";
  }
};

const getStatusIcon = (status: TransactionStatus) => {
  switch (status) {
    case "Completed": return <CheckCircleIcon sx={{ fontSize: 16, color: "#00A884" }} />;
    case "Failed": return <ErrorIcon sx={{ fontSize: 16, color: "#FF5252" }} />;
    case "Pending": return <PendingIcon sx={{ fontSize: 16, color: "#FFB300" }} />;
    default: return <CheckCircleIcon sx={{ fontSize: 16, color: "#29B6F6" }} />;
  }
};

function DetailView({ tx, onBack }: { tx: Transaction; onBack: () => void }) {
  const isSent = tx.type === "sent";

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      <Box sx={{ display: "flex", alignItems: "center", px: 1, py: 0.5, bgcolor: "#1F2C34", minHeight: 56, flexShrink: 0 }}>
        <IconButton onClick={onBack} sx={{ color: "#AEBAC1" }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flex: 1, color: "#E9EDEF", fontWeight: 600, ml: 1 }}>
          Transaction Details
        </Typography>
        <IconButton sx={{ color: "#AEBAC1" }}>
          <ShareIcon />
        </IconButton>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", pb: 3 }}>
        {/* Status Banner */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 4,
            bgcolor: "#1F2C34",
            borderBottom: `1px solid ${alpha("#fff", 0.06)}`,
          }}
        >
          <Box sx={{ position: "relative", mb: 2 }}>
            <Avatar sx={{ width: 72, height: 72, bgcolor: tx.color, fontSize: "1.3rem", fontWeight: 700 }}>
              {tx.avatar}
            </Avatar>
            <Box
              sx={{
                position: "absolute",
                bottom: -4,
                right: -4,
                bgcolor: "#111B21",
                borderRadius: "50%",
                display: "flex",
                p: 0.3,
              }}
            >
              {isSent ? (
                <ArrowUpwardIcon sx={{ fontSize: 18, color: "#FF8C69" }} />
              ) : (
                <ArrowDownwardIcon sx={{ fontSize: 18, color: "#00A884" }} />
              )}
            </Box>
          </Box>

          <Typography variant="h4" sx={{ color: "#E9EDEF", fontWeight: 300, mb: 0.5 }}>
            {tx.amount}
          </Typography>
          <Typography variant="body2" sx={{ color: "#8696A0", mb: 1.5 }}>
            {isSent ? "Sent to" : "Received from"} {tx.name}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            {getStatusIcon(tx.status)}
            <Chip
              label={tx.status}
              size="small"
              sx={{
                bgcolor: alpha(getStatusColor(tx.status), 0.15),
                color: getStatusColor(tx.status),
                fontWeight: 700,
                border: `1px solid ${alpha(getStatusColor(tx.status), 0.3)}`,
              }}
            />
          </Box>
        </Box>

        {/* Transaction Details */}
        <Box sx={{ px: 2, pt: 2 }}>
          <Paper sx={{ bgcolor: "#1F2C34", borderRadius: 2, overflow: "hidden" }}>
            {[
              { label: "Date & Time", value: `${tx.date} · ${tx.time}` },
              { label: "To", value: `${tx.name} (${tx.upi})` },
              { label: "Payment method", value: tx.paymentMethod },
              { label: "Transaction ID", value: tx.txnRef, copy: true },
              { label: "UTR Number", value: tx.utrNo, copy: tx.utrNo !== "—" },
            ].map((row, idx, arr) => (
              <Box key={row.label}>
                <Box sx={{ px: 2, py: 1.5, display: "flex", alignItems: "center" }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="caption" sx={{ color: "#8696A0", display: "block" }}>
                      {row.label}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#E9EDEF", wordBreak: "break-all" }}>
                      {row.value}
                    </Typography>
                  </Box>
                  {row.copy && (
                    <IconButton size="small" sx={{ color: "#8696A0" }}>
                      <ContentCopyIcon fontSize="small" />
                    </IconButton>
                  )}
                </Box>
                {idx < arr.length - 1 && <Divider sx={{ borderColor: alpha("#fff", 0.06) }} />}
              </Box>
            ))}
          </Paper>
        </Box>

        {/* Actions */}
        <Box sx={{ px: 2, pt: 2, display: "flex", gap: 1.5 }}>
          {tx.status === "Failed" && (
            <Button
              fullWidth
              variant="contained"
              startIcon={<ReplayIcon />}
              onClick={() => {}}
              sx={{
                bgcolor: "#00A884",
                color: "#fff",
                textTransform: "none",
                borderRadius: 3,
                py: 1.5,
                fontWeight: 600,
                "&:hover": { bgcolor: "#00896B" },
              }}
            >
              Retry Payment
            </Button>
          )}
          <Button
            fullWidth
            variant="outlined"
            startIcon={<SupportAgentIcon />}
            onClick={() => {}}
            sx={{
              borderColor: alpha("#fff", 0.2),
              color: "#E9EDEF",
              textTransform: "none",
              borderRadius: 3,
              py: 1.5,
              fontWeight: 600,
            }}
          >
            Get Help
          </Button>
        </Box>

        {/* Receipt */}
        <Box sx={{ px: 2, pt: 1.5 }}>
          <Button
            fullWidth
            startIcon={<ReceiptLongIcon />}
            sx={{ color: "#00A884", textTransform: "none", py: 1 }}
          >
            Download Receipt
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default function PaymentTransactionScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [tab, setTab] = useState(0);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  if (selectedTx) {
    return <DetailView tx={selectedTx} onBack={() => setSelectedTx(null)} />;
  }

  const filteredByTab = transactions.filter(tx => {
    if (tab === 0) return true;
    if (tab === 1) return tx.type === "sent";
    if (tab === 2) return tx.type === "received";
    return true;
  });

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#111B21" }}>
      {/* Toolbar */}
      <Box sx={{ display: "flex", alignItems: "center", px: 1, py: 0.5, bgcolor: "#1F2C34", minHeight: 56, flexShrink: 0 }}>
        <IconButton onClick={() => navigate("PaymentHomeScreen")} sx={{ color: "#AEBAC1" }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flex: 1, color: "#E9EDEF", fontWeight: 600, ml: 1 }}>
          Transactions
        </Typography>
      </Box>

      {/* Tabs */}
      <Box sx={{ bgcolor: "#1F2C34", borderBottom: `1px solid ${alpha("#fff", 0.06)}`, flexShrink: 0 }}>
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{
            minHeight: 44,
            "& .MuiTab-root": { color: "#8696A0", textTransform: "none", fontWeight: 600, minHeight: 44 },
            "& .Mui-selected": { color: "#00A884" },
            "& .MuiTabs-indicator": { bgcolor: "#00A884" },
          }}
        >
          <Tab label="All" />
          <Tab label="Sent" />
          <Tab label="Received" />
        </Tabs>
      </Box>

      {/* Transaction List */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {dateGroups.map(group => {
          const groupTxs = group.ids
            .map(id => filteredByTab.find(tx => tx.id === id))
            .filter(Boolean) as Transaction[];

          if (groupTxs.length === 0) return null;

          return (
            <Box key={group.label}>
              {/* Date Header */}
              <Box sx={{ px: 2, py: 1, bgcolor: alpha("#1F2C34", 0.6) }}>
                <Typography variant="caption" sx={{ color: "#8696A0", fontWeight: 700, textTransform: "uppercase", fontSize: "0.7rem", letterSpacing: 0.5 }}>
                  {group.label}
                </Typography>
              </Box>

              {groupTxs.map((tx, idx) => (
                <Box key={tx.id}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      px: 2,
                      py: 1.5,
                      cursor: "pointer",
                      "&:hover": { bgcolor: alpha("#fff", 0.04) },
                      minHeight: 72,
                    }}
                    onClick={() => setSelectedTx(tx)}
                  >
                    <Box sx={{ position: "relative", mr: 2, flexShrink: 0 }}>
                      <Avatar sx={{ width: 48, height: 48, bgcolor: tx.color, fontWeight: 700, fontSize: "0.9rem" }}>
                        {tx.avatar}
                      </Avatar>
                      <Box
                        sx={{
                          position: "absolute",
                          bottom: -2,
                          right: -2,
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          bgcolor: "#111B21",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {tx.type === "sent" ? (
                          <ArrowUpwardIcon sx={{ fontSize: 12, color: "#FF8C69" }} />
                        ) : (
                          <ArrowDownwardIcon sx={{ fontSize: 12, color: "#00A884" }} />
                        )}
                      </Box>
                    </Box>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="body1" sx={{ color: "#E9EDEF", fontWeight: 500 }} noWrap>
                        {tx.name}
                      </Typography>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.25 }}>
                        {getStatusIcon(tx.status)}
                        <Typography variant="caption" sx={{ color: "#8696A0" }}>
                          {tx.status} · {tx.time}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ textAlign: "right", flexShrink: 0 }}>
                      <Typography
                        variant="body2"
                        sx={{ color: tx.type === "sent" ? "#FF8C69" : "#00A884", fontWeight: 600, fontSize: "0.95rem" }}
                      >
                        {tx.type === "sent" ? "-" : "+"}{tx.amount}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "#8696A0" }}>
                        {tx.upi}
                      </Typography>
                    </Box>
                  </Box>
                  {idx < groupTxs.length - 1 && (
                    <Divider sx={{ borderColor: alpha("#fff", 0.06), ml: 8 }} />
                  )}
                </Box>
              ))}
            </Box>
          );
        })}

        {filteredByTab.length === 0 && (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", py: 8 }}>
            <ReceiptLongIcon sx={{ fontSize: 64, color: alpha("#fff", 0.15), mb: 2 }} />
            <Typography variant="h6" sx={{ color: "#8696A0", fontWeight: 600 }}>
              No transactions yet
            </Typography>
            <Typography variant="body2" sx={{ color: alpha("#8696A0", 0.7), mt: 0.5, textAlign: "center", px: 4 }}>
              Your payment history will appear here
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}