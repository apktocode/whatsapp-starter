import React from "react";
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  onBack?: () => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onBack,
  placeholder = "Search...",
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        bgcolor: "#2A3942",
        borderRadius: 2,
        mx: 1,
        my: 0.5,
        px: 1,
        height: 44,
      }}
    >
      {onBack ? (
        <IconButton onClick={onBack} sx={{ color: "#8696A0", p: 0.5 }}>
          <ArrowBackIcon fontSize="small" />
        </IconButton>
      ) : (
        <SearchIcon sx={{ color: "#8696A0", mr: 1 }} />
      )}
      <InputBase
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus
        sx={{ flex: 1, color: "#E9EDEF", fontSize: 15 }}
      />
      {value && (
        <IconButton onClick={() => onChange("")} sx={{ color: "#8696A0", p: 0.5 }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      )}
    </Box>
  );
};