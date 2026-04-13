import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Dialog from "@mui/material/Dialog";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

const COUNTRY_CODES = [
  { code: "+1", country: "US" },
  { code: "+44", country: "GB" },
  { code: "+91", country: "IN" },
  { code: "+55", country: "BR" },
  { code: "+52", country: "MX" },
  { code: "+49", country: "DE" },
  { code: "+33", country: "FR" },
  { code: "+81", country: "JP" },
  { code: "+86", country: "CN" },
  { code: "+7", country: "RU" },
];

const PhoneVerificationScreen = ({ navigate }: { navigate: (screen: string) => void }) => {
  const [phoneNumber, setPhoneNumber] = useState("650 555 0100");
  const [countryCode, setCountryCode] = useState("+1");
  const [cancelDialog, setCancelDialog] = useState(false);

  const handleSubmit = () => {
    navigate("OTPScreen");
  };

  return (
    <Box sx={{ minHeight: "100dvh", bgcolor: "#111B21", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#1F2C34" }}>
        <Toolbar>
          <IconButton
            edge="start"
            onClick={() => setCancelDialog(true)}
            sx={{ color: "#E9EDEF", mr: 1 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography
            variant="h6"
            sx={{
              color: "#E9EDEF",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 600,
              flex: 1,
              fontSize: 18,
            }}
          >
            Verify your phone number
          </Typography>
          <IconButton
            onClick={() => navigate("HelpCenterScreen")}
            sx={{ color: "#E9EDEF" }}
          >
            <HelpOutlineIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, px: 3, py: 4, display: "flex", flexDirection: "column" }}>
        <Stack spacing={3}>
          <Typography
            variant="body1"
            sx={{
              color: "#8696A0",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              textAlign: "center",
              lineHeight: 1.6,
            }}
          >
            WhatsApp will need to verify your phone number.{" "}
            <Box
              component="span"
              sx={{ color: "#00A884", cursor: "pointer", textDecoration: "underline" }}
              onClick={() => navigate("HelpCenterScreen")}
            >
              What's my number?
            </Box>
          </Typography>

          {/* Country selector */}
          <Box
            sx={{
              border: "1px solid #2A3942",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                px: 2,
                py: 1,
                borderBottom: "1px solid #2A3942",
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: "#8696A0",
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                }}
              >
                Country
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Typography
                  sx={{
                    color: "#E9EDEF",
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    fontSize: 16,
                  }}
                >
                  United States
                </Typography>
                <Select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  variant="standard"
                  disableUnderline
                  sx={{
                    color: "#00A884",
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    fontSize: 16,
                    ".MuiSvgIcon-root": { color: "#8696A0" },
                  }}
                >
                  {COUNTRY_CODES.map((c) => (
                    <MenuItem key={c.code} value={c.code} sx={{ bgcolor: "#1F2C34", color: "#E9EDEF" }}>
                      {c.country} {c.code}
                    </MenuItem>
                  ))}
                </Select>
              </Box>
            </Box>

            {/* Phone number input */}
            <Box sx={{ px: 2, py: 1, display: "flex", alignItems: "center", gap: 1 }}>
              <Typography
                sx={{
                  color: "#00A884",
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  fontSize: 16,
                  fontWeight: 500,
                  minWidth: 40,
                }}
              >
                {countryCode}
              </Typography>
              <TextField
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                variant="standard"
                placeholder="Phone number"
                fullWidth
                InputProps={{
                  disableUnderline: true,
                  style: {
                    color: "#E9EDEF",
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    fontSize: 18,
                  },
                }}
                inputProps={{ inputMode: "tel" }}
                sx={{
                  "& .MuiInputBase-input::placeholder": { color: "#8696A0" },
                }}
              />
            </Box>
          </Box>

          <Typography
            variant="caption"
            sx={{
              color: "#8696A0",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              textAlign: "center",
              fontSize: 12,
              lineHeight: 1.6,
            }}
          >
            Carrier charges may apply. We will send a verification code to{" "}
            <Box component="span" sx={{ color: "#E9EDEF", fontWeight: 600 }}>
              {countryCode} {phoneNumber}
            </Box>
          </Typography>

          <Button
            variant="contained"
            fullWidth
            onClick={handleSubmit}
            sx={{
              bgcolor: "#00A884",
              color: "#111B21",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 700,
              fontSize: 16,
              py: 1.75,
              borderRadius: 3,
              textTransform: "none",
              minHeight: 52,
              "&:hover": { bgcolor: "#00C49A" },
            }}
          >
            Next
          </Button>

          {/* Alternative methods */}
          <Stack spacing={2} sx={{ pt: 2 }}>
            <Typography
              variant="body2"
              sx={{
                color: "#8696A0",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                textAlign: "center",
              }}
            >
              You can also verify via:
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button
                variant="outlined"
                onClick={() => navigate("OTPScreen")}
                sx={{
                  color: "#00A884",
                  borderColor: "#2A3942",
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  textTransform: "none",
                  borderRadius: 2,
                  fontSize: 13,
                  px: 2,
                  minHeight: 44,
                }}
              >
                Voice call
              </Button>
              <Button
                variant="outlined"
                onClick={() => navigate("OTPScreen")}
                sx={{
                  color: "#00A884",
                  borderColor: "#2A3942",
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  textTransform: "none",
                  borderRadius: 2,
                  fontSize: 13,
                  px: 2,
                  minHeight: 44,
                }}
              >
                Flash call
              </Button>
            </Stack>
          </Stack>
        </Stack>
      </Box>

      {/* Cancel verification dialog */}
      <Dialog
        open={cancelDialog}
        onClose={() => setCancelDialog(false)}
        PaperProps={{
          sx: { bgcolor: "#1F2C34", borderRadius: 3, mx: 3 },
        }}
      >
        <Box sx={{ p: 3 }}>
          <Typography
            variant="h6"
            sx={{
              color: "#E9EDEF",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 600,
              mb: 1.5,
            }}
          >
            Cancel verification?
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#8696A0",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              mb: 3,
            }}
          >
            If you go back now, you will need to start the verification process again.
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button
              onClick={() => setCancelDialog(false)}
              sx={{
                color: "#00A884",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                textTransform: "none",
                minHeight: 44,
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={() => navigate("WelcomeScreen")}
              sx={{
                color: "#00A884",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                textTransform: "none",
                minHeight: 44,
                fontWeight: 700,
              }}
            >
              OK
            </Button>
          </Stack>
        </Box>
      </Dialog>
    </Box>
  );
};

export default PhoneVerificationScreen;