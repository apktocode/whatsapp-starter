import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import InputBase from "@mui/material/InputBase";
import Badge from "@mui/material/Badge";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import StarIcon from "@mui/icons-material/Star";
import FilterListIcon from "@mui/icons-material/FilterList";
import CloseIcon from "@mui/icons-material/Close";
import { alpha } from "@mui/material/styles";
import FilterBottomSheetScreen from "./FilterBottomSheetScreen";

const CONTEXT_CATEGORY = "Beauty & Wellness";

const BASE_RESULTS = [
  {
    id: "1",
    name: "Glow Studio",
    category: "Hair Salon",
    description: "Color specialists & expert styling",
    distance: "0.5 km",
    rating: 4.9,
    reviews: 204,
    verified: true,
    image: "https://picsum.photos/seed/glow1/60/60",
  },
  {
    id: "2",
    name: "Zen Spa",
    category: "Day Spa",
    description: "Massages & facials for mind and body",
    distance: "1.0 km",
    rating: 4.7,
    reviews: 189,
    verified: true,
    image: "https://picsum.photos/seed/spa1/60/60",
  },
  {
    id: "3",
    name: "The Beauty Lounge",
    category: "Beauty Salon",
    description: "Full beauty services under one roof",
    distance: "1.3 km",
    rating: 4.5,
    reviews: 124,
    verified: false,
    image: "https://picsum.photos/seed/beauty3/60/60",
  },
  {
    id: "4",
    name: "Skin & Soul",
    category: "Skincare Clinic",
    description: "Professional skin treatments & facials",
    distance: "1.8 km",
    rating: 4.8,
    reviews: 98,
    verified: true,
    image: "https://picsum.photos/seed/skin1/60/60",
  },
];

const NAILS_RESULTS = [
  {
    id: "5",
    name: "Nail Bar & Co.",
    category: "Nail Salon",
    description: "Gel & acrylic nail art specialists",
    distance: "0.7 km",
    rating: 4.6,
    reviews: 152,
    verified: false,
    image: "https://picsum.photos/seed/nail1/60/60",
  },
  {
    id: "6",
    name: "Pretty Nails Studio",
    category: "Nail Salon",
    description: "Luxury manicures & pedicures",
    distance: "1.1 km",
    rating: 4.4,
    reviews: 87,
    verified: true,
    image: "https://picsum.photos/seed/nail2/60/60",
  },
];

export default function BusinessDirectoryContextualSearchScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [query, setQuery] = useState("");
  const [contextActive, setContextActive] = useState(true);
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilters, setActiveFilters] = useState(0);

  const getResults = () => {
    const lower = query.toLowerCase();
    if (lower.includes("nail")) return NAILS_RESULTS;
    if (lower.length > 0) {
      return BASE_RESULTS.filter(
        (b) =>
          b.name.toLowerCase().includes(lower) ||
          b.category.toLowerCase().includes(lower) ||
          b.description.toLowerCase().includes(lower)
      );
    }
    return BASE_RESULTS;
  };

  const results = getResults();

  if (showFilter) {
    return (
      <FilterBottomSheetScreen
        navigate={navigate}
        onClose={() => setShowFilter(false)}
        onApply={(count) => {
          setActiveFilters(count);
          setShowFilter(false);
        }}
      />
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "background.default" }}>
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: "#1F2C34" }}>
        <Toolbar sx={{ gap: 1, px: 1 }}>
          <IconButton edge="start" onClick={() => navigate("BusinessDirectoryScreen")} sx={{ color: "white" }}>
            <ArrowBackIcon />
          </IconButton>
          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              bgcolor: alpha("#fff", 0.12),
              borderRadius: 2,
              px: 1.5,
              height: 40,
            }}
          >
            <SearchIcon sx={{ color: alpha("#fff", 0.6), fontSize: 20, mr: 1 }} />
            <InputBase
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search in ${CONTEXT_CATEGORY}...`}
              sx={{
                flex: 1,
                color: "white",
                fontSize: "0.9rem",
                "& input::placeholder": { color: alpha("#fff", 0.5) },
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              }}
            />
            {query.length > 0 && (
              <IconButton size="small" onClick={() => setQuery("")} sx={{ color: alpha("#fff", 0.6), p: 0.25 }}>
                <ClearIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
          <Badge badgeContent={activeFilters > 0 ? activeFilters : null} color="error">
            <IconButton
              onClick={() => setShowFilter(true)}
              sx={{ color: activeFilters > 0 ? "#00A884" : alpha("#fff", 0.8) }}
            >
              <FilterListIcon />
            </IconButton>
          </Badge>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Context chip + filter row */}
        <Box sx={{ px: 2, pt: 1.5, pb: 1 }}>
          <Stack direction="row" spacing={1} alignItems="center">
            {contextActive && (
              <Chip
                label={CONTEXT_CATEGORY}
                onDelete={() => setContextActive(false)}
                deleteIcon={<CloseIcon sx={{ fontSize: "14px !important" }} />}
                sx={{
                  bgcolor: alpha("#00A884", 0.15),
                  color: "#00A884",
                  fontWeight: 700,
                  "& .MuiChip-deleteIcon": { color: "#00A884" },
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                }}
              />
            )}
            <Typography
              variant="caption"
              sx={{ color: "text.disabled", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
            >
              {results.length} businesses found
            </Typography>
          </Stack>
        </Box>

        {/* Results */}
        <Box sx={{ px: 2, pb: 2 }}>
          {results.length === 0 ? (
            <Box sx={{ textAlign: "center", mt: 6 }}>
              <Typography variant="h6" sx={{ color: "text.secondary" }}>
                No businesses found
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.disabled", mt: 0.5, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
              >
                {contextActive
                  ? `No results in ${CONTEXT_CATEGORY}. Try removing the category filter.`
                  : "Try different keywords or clear filters."}
              </Typography>
            </Box>
          ) : (
            <Stack spacing={1.5}>
              {results.map((biz) => (
                <Card key={biz.id} sx={{ bgcolor: "#1F2C34", borderRadius: 2 }}>
                  <CardActionArea onClick={() => navigate("BusinessProfileScreen")} sx={{ p: 1.5 }}>
                    <Stack direction="row" spacing={1.5} alignItems="flex-start">
                      <Avatar src={biz.image} sx={{ width: 52, height: 52, borderRadius: 1.5 }} variant="rounded" />
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Stack direction="row" alignItems="center" spacing={0.75} sx={{ mb: 0.2 }}>
                          <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: 700, color: "text.primary", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
                            noWrap
                          >
                            {biz.name}
                          </Typography>
                          {biz.verified && (
                            <Chip
                              label="Verified"
                              size="small"
                              sx={{
                                height: 16,
                                fontSize: "0.6rem",
                                bgcolor: alpha("#00A884", 0.15),
                                color: "#00A884",
                                fontWeight: 700,
                              }}
                            />
                          )}
                        </Stack>
                        <Typography
                          variant="caption"
                          sx={{ color: "#00A884", fontWeight: 600, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
                        >
                          {biz.category}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "text.secondary", fontSize: "0.78rem", mt: 0.3, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
                        >
                          {biz.description}
                        </Typography>
                        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mt: 0.5 }}>
                          <Stack direction="row" alignItems="center" spacing={0.3}>
                            <LocationOnIcon sx={{ fontSize: 12, color: "text.disabled" }} />
                            <Typography variant="caption" sx={{ color: "text.disabled", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                              {biz.distance}
                            </Typography>
                          </Stack>
                          <Stack direction="row" alignItems="center" spacing={0.3}>
                            <StarIcon sx={{ fontSize: 12, color: "#FFD700" }} />
                            <Typography variant="caption" sx={{ color: "text.secondary", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                              {biz.rating} ({biz.reviews})
                            </Typography>
                          </Stack>
                        </Stack>
                      </Box>
                    </Stack>
                  </CardActionArea>
                </Card>
              ))}
            </Stack>
          )}
        </Box>
      </Box>
    </Box>
  );
}