import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import Checkbox from "@mui/material/Checkbox";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import CloseIcon from "@mui/icons-material/Close";
import { alpha } from "@mui/material/styles";

const FILTER_OPTIONS = [
  { id: "food", label: "Food & Drink" },
  { id: "shopping", label: "Shopping" },
  { id: "beauty", label: "Beauty & Wellness" },
  { id: "health", label: "Health & Medical" },
  { id: "professional", label: "Professional Services" },
  { id: "home", label: "Home & Garden" },
  { id: "education", label: "Education" },
];

interface FilterBottomSheetProps {
  navigate: (screen: string) => void;
  onClose?: () => void;
  onApply?: (count: number) => void;
}

export default function FilterBottomSheetScreen({ navigate, onClose, onApply }: FilterBottomSheetProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set(["food", "beauty"]));

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleReset = () => setSelected(new Set());

  const handleApply = () => {
    if (onApply) {
      onApply(selected.size);
    } else {
      navigate("BusinessDirectoryScreen");
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigate("BusinessDirectoryScreen");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        bgcolor: alpha("#000", 0.5),
        justifyContent: "flex-end",
      }}
    >
      {/* Backdrop tap to close */}
      <Box
        sx={{ flex: 1 }}
        onClick={handleClose}
      />

      <Paper
        sx={{
          bgcolor: "#1F2C34",
          borderRadius: "16px 16px 0 0",
          maxHeight: "80dvh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
        elevation={8}
      >
        {/* Handle */}
        <Box sx={{ display: "flex", justifyContent: "center", pt: 1.5, pb: 0.5 }}>
          <Box
            sx={{
              width: 36,
              height: 4,
              borderRadius: 2,
              bgcolor: alpha("#fff", 0.3),
            }}
          />
        </Box>

        {/* Header */}
        <Stack
          direction="row"
          alignItems="center"
          sx={{ px: 2, py: 1.5 }}
        >
          <Typography
            variant="h6"
            sx={{
              flex: 1,
              fontWeight: 700,
              color: "text.primary",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            }}
          >
            Filters
          </Typography>
          <IconButton
            onClick={handleClose}
            sx={{ color: "text.secondary", minWidth: 44, minHeight: 44 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <Divider sx={{ borderColor: alpha("#fff", 0.08) }} />

        {/* Filter list */}
        <Box sx={{ flex: 1, overflowY: "auto" }}>
          {FILTER_OPTIONS.map((option, index) => (
            <React.Fragment key={option.id}>
              <Box
                onClick={() => toggle(option.id)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  px: 2,
                  py: 0.5,
                  minHeight: 52,
                  cursor: "pointer",
                  "&:active": { bgcolor: alpha("#fff", 0.05) },
                }}
              >
                <Checkbox
                  checked={selected.has(option.id)}
                  onChange={() => toggle(option.id)}
                  sx={{
                    color: alpha("#fff", 0.4),
                    "&.Mui-checked": { color: "#00A884" },
                    p: 1,
                    mr: 0.5,
                  }}
                />
                <Typography
                  variant="body1"
                  sx={{
                    color: selected.has(option.id) ? "text.primary" : "text.secondary",
                    fontWeight: selected.has(option.id) ? 600 : 400,
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  }}
                >
                  {option.label}
                </Typography>
              </Box>
              {index < FILTER_OPTIONS.length - 1 && (
                <Divider sx={{ borderColor: alpha("#fff", 0.05), ml: 7 }} />
              )}
            </React.Fragment>
          ))}
        </Box>

        <Divider sx={{ borderColor: alpha("#fff", 0.08) }} />

        {/* Action buttons */}
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ px: 2, py: 2 }}
        >
          <Button
            variant="outlined"
            fullWidth
            onClick={handleReset}
            sx={{
              color: "text.secondary",
              borderColor: alpha("#fff", 0.2),
              borderRadius: 2,
              py: 1.2,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 600,
              textTransform: "none",
              "&:hover": { borderColor: alpha("#fff", 0.4) },
            }}
          >
            Reset
          </Button>
          <Button
            variant="contained"
            fullWidth
            onClick={handleApply}
            sx={{
              bgcolor: "#00A884",
              color: "white",
              borderRadius: 2,
              py: 1.2,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 600,
              textTransform: "none",
              "&:hover": { bgcolor: "#008c6e" },
            }}
          >
            Apply{selected.size > 0 ? ` (${selected.size})` : ""}
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}