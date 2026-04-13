import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function WelcomeScreen({ navigate }: { navigate: (s: string) => void }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100dvh",
        bgcolor: "#111B21",
        px: 3,
        gap: 3,
      }}
    >
      <Typography sx={{ fontSize: 48 }}>💬</Typography>
      <Typography sx={{ color: "#00A884", fontWeight: 700, fontSize: 28 }}>
        WhatsApp
      </Typography>
      <Typography sx={{ color: "#8696A0", fontSize: 15, textAlign: "center", lineHeight: 1.6 }}>
        Simple. Reliable. Private. Send messages and call for free.
      </Typography>
      <Button
        variant="contained"
        fullWidth
        onClick={() => navigate("PhoneVerificationScreen")}
        sx={{
          bgcolor: "#00A884",
          color: "#fff",
          borderRadius: 8,
          py: 1.5,
          fontSize: 16,
          fontWeight: 700,
          mt: 2,
          "&:hover": { bgcolor: "#008f72" },
        }}
      >
        Agree and Continue
      </Button>
      <Typography sx={{ color: "#8696A0", fontSize: 12, textAlign: "center" }}>
        Read our Privacy Policy. Tap "Agree and Continue" to accept the Terms of Service.
      </Typography>
    </Box>
  );
}