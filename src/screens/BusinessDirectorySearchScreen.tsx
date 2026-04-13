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
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Badge from "@mui/material/Badge";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import StarIcon from "@mui/icons-material/Star";
import FilterListIcon from "@mui/icons-material/FilterList";
import LocalDiningIcon from "@mui/icons-material/LocalDining";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import SpaIcon from "@mui/icons-material/Spa";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import SchoolIcon from "@mui/icons-material/School";
import HomeRepairServiceIcon from "@mui/icons-material/HomeRepairService";
import WorkIcon from "@mui/icons-material/Work";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { alpha } from "@mui/material/styles";
import FilterBottomSheetScreen from "./FilterBottomSheetScreen";

const ROOT_CATEGORIES = [
  { id: "food", label: "Food & Drink", icon: <LocalDiningIcon />, color: "#FF6B35" },
  { id: "shopping", label: "Shopping", icon: <ShoppingBagIcon />, color: "#7B61FF" },
  { id: "beauty", label: "Health & Beauty", icon: <SpaIcon />, color: "#FF69B4" },
  { id: "health", label: "Health & Medical", icon: <MedicalServicesIcon />, color: "#00C853" },
  { id: "professional", label: "Professional Services", icon: <WorkIcon />, color: "#2196F3" },
  { id: "education", label: "Education", icon: <SchoolIcon />, color: "#FF9800" },
  { id: "home", label: "Home Services", icon: <HomeRepairServiceIcon />, color: "#795548" },
];

const FOOD_SUBCATEGORIES = [
  "Restaurants",
  "Bakeries",
  "Cafes & Coffee",
  "Fast Food",
  "Desserts & Ice Cream",
  "Grocery & Supermarkets",
  "Street Food",
];

const PIZZA_RESULTS = [
  {
    id: "1",
    name: "Napoli Kitchen",
    category: "Italian Restaurant",
    description: "Authentic wood-fired pizza",
    distance: "0.8 km",
    rating: 4.6,
    reviews: 528,
    verified: true,
    image: "https://picsum.photos/seed/napoli/60/60",
  },
  {
    id: "2",
    name: "Pizza Palace",
    category: "Fast Food",
    description: "Delivery & takeaway",
    distance: "2.1 km",
    rating: 4.2,
    reviews: 341,
    verified: false,
    image: "https://picsum.photos/seed/pizza2/60/60",
  },
  {
    id: "3",
    name: "The Pizza Co.",
    category: "Restaurant",
    description: "Family friendly, dine-in",
    distance: "3.4 km",
    rating: 4.5,
    reviews: 215,
    verified: true,
    image: "https://picsum.photos/seed/pizza3/60/60",
  },
];

export default function BusinessDirectorySearchScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showSubcategories, setShowSubcategories] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilters, setActiveFilters] = useState(0);

  const results = query.length > 0 ? PIZZA_RESULTS : [];
  const showCategories = !selectedCategory && query.length === 0;
  const showSubcats = selectedCategory === "food" && showSubcategories && query.length === 0;
  const showResults = query.length > 0 || (selectedCategory && !showSubcategories);

  const handleCategoryTap = (catId: string) => {
    setSelectedCategory(catId);
    setShowSubcategories(catId === "food");
  };

  const handleBack = () => {
    if (showSubcategories) {
      setShowSubcategories(false);
      setSelectedCategory(null);
    } else {
      navigate("BusinessDirectoryScreen");
    }
  };

  const breadcrumb = selectedCategory
    ? ROOT_CATEGORIES.find((c) => c.id === selectedCategory)?.label
    : null;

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
          <IconButton edge="start" onClick={handleBack} sx={{ color: "white" }}>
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
              placeholder={breadcrumb ? `Search in ${breadcrumb}...` : "Search for businesses..."}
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
        {/* Breadcrumb */}
        {breadcrumb && (
          <Box sx={{ px: 2, pb: 1 }}>
            <Stack direction="row" alignItems="center" spacing={0.5}>
              <Typography
                variant="caption"
                sx={{ color: alpha("#fff", 0.6), cursor: "pointer", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
                onClick={() => { setSelectedCategory(null); setShowSubcategories(false); }}
              >
                All Categories
              </Typography>
              <ChevronRightIcon sx={{ fontSize: 14, color: alpha("#fff", 0.4) }} />
              <Typography
                variant="caption"
                sx={{ color: "#00A884", fontWeight: 600, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
              >
                {breadcrumb}
              </Typography>
            </Stack>
          </Box>
        )}
      </AppBar>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Root category grid */}
        {showCategories && (
          <Box sx={{ p: 2 }}>
            <Typography
              variant="subtitle2"
              sx={{ color: "text.secondary", mb: 1.5, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
            >
              Browse Categories
            </Typography>
            <Grid container spacing={1.5}>
              {ROOT_CATEGORIES.map((cat) => (
                <Grid item xs={6} key={cat.id}>
                  <Paper
                    onClick={() => handleCategoryTap(cat.id)}
                    sx={{
                      bgcolor: "#1F2C34",
                      p: 2,
                      borderRadius: 2,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      "&:active": { bgcolor: alpha("#fff", 0.08) },
                    }}
                  >
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        bgcolor: alpha(cat.color, 0.15),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: cat.color,
                        flexShrink: 0,
                      }}
                    >
                      {cat.icon}
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        color: "text.primary",
                        fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                        fontSize: "0.8rem",
                        lineHeight: 1.2,
                      }}
                    >
                      {cat.label}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Subcategories */}
        {showSubcats && (
          <Box sx={{ px: 2, py: 1 }}>
            <Typography
              variant="subtitle2"
              sx={{ color: "text.secondary", mb: 1, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
            >
              Food & Drink
            </Typography>
            <Stack divider={<Divider sx={{ borderColor: alpha("#fff", 0.06) }} />}>
              {FOOD_SUBCATEGORIES.map((sub) => (
                <Box
                  key={sub}
                  onClick={() => {
                    setShowSubcategories(false);
                    setQuery(sub);
                  }}
                  sx={{
                    py: 1.5,
                    px: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    "&:active": { bgcolor: alpha("#fff", 0.05) },
                    borderRadius: 1,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: "text.primary", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
                  >
                    {sub}
                  </Typography>
                  <ChevronRightIcon sx={{ color: "text.disabled", fontSize: 18 }} />
                </Box>
              ))}
            </Stack>
          </Box>
        )}

        {/* Search results */}
        {query.length > 0 && (
          <Box sx={{ px: 2, py: 1.5 }}>
            {results.length === 0 ? (
              <Box sx={{ textAlign: "center", mt: 6 }}>
                <Typography variant="h6" sx={{ color: "text.secondary" }}>
                  No results found
                </Typography>
                <Typography variant="body2" sx={{ color: "text.disabled", mt: 0.5 }}>
                  Try different keywords or remove filters
                </Typography>
              </Box>
            ) : (
              <Stack spacing={1.5}>
                <Typography
                  variant="caption"
                  sx={{ color: "text.disabled", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
                >
                  {results.length} results for "{query}"
                </Typography>
                {results.map((biz) => (
                  <Card key={biz.id} sx={{ bgcolor: "#1F2C34", borderRadius: 2 }}>
                    <CardActionArea onClick={() => navigate("BusinessProfileScreen")} sx={{ p: 1.5 }}>
                      <Stack direction="row" spacing={1.5} alignItems="flex-start">
                        <Avatar src={biz.image} sx={{ width: 52, height: 52, borderRadius: 1.5 }} variant="rounded" />
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Stack direction="row" alignItems="center" spacing={0.75}>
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
                            sx={{ color: "text.secondary", fontSize: "0.78rem", mt: 0.25, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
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
        )}
      </Box>
    </Box>
  );
}