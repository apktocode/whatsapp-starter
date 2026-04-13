import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import StarIcon from "@mui/icons-material/Star";
import { alpha } from "@mui/material/styles";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "food", label: "Food & Drink" },
  { id: "shopping", label: "Shopping" },
  { id: "beauty", label: "Beauty" },
  { id: "health", label: "Health" },
  { id: "nearby", label: "Nearby" },
];

const BUSINESSES = [
  {
    id: "1",
    name: "The Bread Basket",
    category: "Bakery",
    categoryId: "food",
    description: "Fresh artisan breads and pastries daily",
    distance: "1.2 km away",
    rating: 4.8,
    reviews: 312,
    image: "https://picsum.photos/seed/bakery1/80/80",
  },
  {
    id: "2",
    name: "Napoli Kitchen",
    category: "Italian Restaurant",
    categoryId: "food",
    description: "Authentic wood-fired pizza and pasta",
    distance: "0.8 km away",
    rating: 4.6,
    reviews: 528,
    image: "https://picsum.photos/seed/napoli/80/80",
  },
  {
    id: "3",
    name: "Glow Studio",
    category: "Hair Salon",
    categoryId: "beauty",
    description: "Color specialists & styling experts",
    distance: "0.5 km away",
    rating: 4.9,
    reviews: 204,
    image: "https://picsum.photos/seed/glow1/80/80",
  },
  {
    id: "4",
    name: "Zen Spa",
    category: "Day Spa",
    categoryId: "health",
    description: "Massages, facials & body treatments",
    distance: "1.0 km away",
    rating: 4.7,
    reviews: 189,
    image: "https://picsum.photos/seed/spa1/80/80",
  },
  {
    id: "5",
    name: "Urban Threads",
    category: "Clothing Store",
    categoryId: "shopping",
    description: "Trendy fashion for men & women",
    distance: "0.3 km away",
    rating: 4.4,
    reviews: 97,
    image: "https://picsum.photos/seed/urban1/80/80",
  },
  {
    id: "6",
    name: "MedPlus Pharmacy",
    category: "Pharmacy",
    categoryId: "health",
    description: "24/7 pharmacy & health products",
    distance: "0.6 km away",
    rating: 4.5,
    reviews: 441,
    image: "https://picsum.photos/seed/medplus/80/80",
  },
  {
    id: "7",
    name: "Brew & Bean",
    category: "Cafe",
    categoryId: "food",
    description: "Specialty coffee & light bites",
    distance: "0.2 km away",
    rating: 4.7,
    reviews: 673,
    image: "https://picsum.photos/seed/cafe1/80/80",
  },
  {
    id: "8",
    name: "Nail Bar & Co.",
    category: "Nail Salon",
    categoryId: "beauty",
    description: "Gel & acrylic nail art specialists",
    distance: "0.7 km away",
    rating: 4.6,
    reviews: 152,
    image: "https://picsum.photos/seed/nail1/80/80",
  },
];

export default function BusinessDirectoryScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? BUSINESSES
      : BUSINESSES.filter((b) => b.categoryId === activeCategory);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        bgcolor: "background.default",
      }}
    >
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: "#1F2C34" }}>
        <Toolbar sx={{ gap: 1 }}>
          <IconButton
            edge="start"
            onClick={() => navigate("ChannelsListScreen")}
            sx={{ color: "white", minWidth: 44, minHeight: 44 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography
            variant="h6"
            sx={{
              flex: 1,
              fontWeight: 600,
              color: "white",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            }}
          >
            Business Directory
          </Typography>
          <IconButton
            onClick={() => navigate("BusinessDirectoryScreen")}
            sx={{ color: "white", minWidth: 44, minHeight: 44 }}
          >
            <SearchIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Category chips */}
      <Box
        sx={{
          px: 1.5,
          py: 1,
          bgcolor: "#1F2C34",
          overflowX: "auto",
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
        }}
      >
        <Stack direction="row" spacing={1} sx={{ width: "max-content" }}>
          {CATEGORIES.map((cat) => (
            <Chip
              key={cat.id}
              label={cat.label}
              onClick={() => setActiveCategory(cat.id)}
              sx={{
                bgcolor:
                  activeCategory === cat.id ? "#00A884" : alpha("#fff", 0.12),
                color:
                  activeCategory === cat.id ? "white" : alpha("#fff", 0.8),
                fontWeight: activeCategory === cat.id ? 700 : 400,
                "&:hover": {
                  bgcolor:
                    activeCategory === cat.id
                      ? "#00A884"
                      : alpha("#fff", 0.2),
                },
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                minHeight: 36,
              }}
            />
          ))}
        </Stack>
      </Box>

      <Divider sx={{ borderColor: alpha("#fff", 0.08) }} />

      {/* Business listings */}
      <Box sx={{ flex: 1, overflowY: "auto", px: 2, py: 1.5 }}>
        {filtered.length === 0 ? (
          <Box sx={{ textAlign: "center", mt: 8, px: 3 }}>
            <Typography
              variant="h6"
              sx={{
                color: "text.secondary",
                mb: 1,
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              }}
            >
              No businesses found
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.disabled",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              }}
            >
              Try selecting a different category
            </Typography>
          </Box>
        ) : (
          <Stack spacing={1.5}>
            {filtered.map((biz) => (
              <Card
                key={biz.id}
                sx={{ bgcolor: "#1F2C34", borderRadius: 2, overflow: "hidden" }}
              >
                <CardActionArea
                  onClick={() => navigate("BusinessProfileScreen")}
                  sx={{ p: 1.5 }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="flex-start">
                    <Avatar
                      src={biz.image}
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: 2,
                        flexShrink: 0,
                      }}
                      variant="rounded"
                    />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 700,
                          color: "text.primary",
                          fontFamily:
                            "Inter, Roboto, Helvetica, Arial, sans-serif",
                          lineHeight: 1.2,
                          mb: 0.25,
                        }}
                        noWrap
                      >
                        {biz.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#00A884",
                          fontWeight: 600,
                          fontFamily:
                            "Inter, Roboto, Helvetica, Arial, sans-serif",
                        }}
                      >
                        {biz.category}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          mt: 0.5,
                          fontSize: "0.8rem",
                          fontFamily:
                            "Inter, Roboto, Helvetica, Arial, sans-serif",
                        }}
                        noWrap
                      >
                        {biz.description}
                      </Typography>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1.5}
                        sx={{ mt: 0.75 }}
                      >
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={0.3}
                        >
                          <LocationOnIcon
                            sx={{ fontSize: 13, color: "text.disabled" }}
                          />
                          <Typography
                            variant="caption"
                            sx={{
                              color: "text.disabled",
                              fontFamily:
                                "Inter, Roboto, Helvetica, Arial, sans-serif",
                            }}
                          >
                            {biz.distance}
                          </Typography>
                        </Stack>
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={0.3}
                        >
                          <StarIcon sx={{ fontSize: 13, color: "#FFD700" }} />
                          <Typography
                            variant="caption"
                            sx={{
                              color: "text.secondary",
                              fontFamily:
                                "Inter, Roboto, Helvetica, Arial, sans-serif",
                            }}
                          >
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
  );
}