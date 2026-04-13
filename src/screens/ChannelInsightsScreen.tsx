import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PeopleIcon from "@mui/icons-material/People";
import SendIcon from "@mui/icons-material/Send";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { AppToolbar } from "../components/AppToolbar";

const PERIODS: Array<"7d" | "28d" | "90d"> = ["7d", "28d", "90d"];
const PERIOD_LABELS: Record<string, string> = { "7d": "7 days", "28d": "28 days", "90d": "90 days" };

const STATS: Record<string, { followers: number; followerGrowth: number; updatesSent: number; totalReach: number }> = {
  "7d": { followers: 84321, followerGrowth: 312, updatesSent: 7, totalReach: 587000 },
  "28d": { followers: 84321, followerGrowth: 1204, updatesSent: 28, totalReach: 2341000 },
  "90d": { followers: 84321, followerGrowth: 4820, updatesSent: 84, totalReach: 7890000 },
};

const POSTS = [
  { id: "1", title: "Google I/O 2025 recap", date: "Jun 3", views: 41200, reactions: 3120, thumb: "https://picsum.photos/60/60?random=30" },
  { id: "2", title: "Apple's AI plans leak", date: "Jun 2", views: 38900, reactions: 2870, thumb: "https://picsum.photos/60/60?random=31" },
  { id: "3", title: "Tesla FSD update", date: "Jun 1", views: 29300, reactions: 1940, thumb: "https://picsum.photos/60/60?random=32" },
  { id: "4", title: "Meta's AR glasses launch", date: "May 31", views: 25100, reactions: 1580, thumb: "https://picsum.photos/60/60?random=33" },
  { id: "5", title: "OpenAI GPT-5 rumored", date: "May 30", views: 44700, reactions: 4200, thumb: "https://picsum.photos/60/60?random=34" },
  { id: "6", title: "Nvidia Blackwell chips", date: "May 29", views: 31800, reactions: 2100, thumb: "https://picsum.photos/60/60?random=35" },
  { id: "7", title: "Samsung Galaxy S25 leaks", date: "May 28", views: 19200, reactions: 980, thumb: "https://picsum.photos/60/60?random=36" },
];

const CHART_DATA_28D = [
  83117, 83205, 83298, 83341, 83402, 83480, 83510, 83571, 83640, 83712,
  83744, 83801, 83850, 83912, 83970, 84010, 84055, 84100, 84140, 84185,
  84210, 84240, 84268, 84290, 84300, 84310, 84318, 84321,
];

export default function ChannelInsightsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [period, setPeriod] = useState<"7d" | "28d" | "90d">("28d");
  const stats = STATS[period];

  const formatNum = (n: number) => {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
    if (n >= 1000) return (n / 1000).toFixed(1) + "K";
    return n.toString();
  };

  const chartMax = Math.max(...CHART_DATA_28D);
  const chartMin = Math.min(...CHART_DATA_28D);
  const chartRange = chartMax - chartMin || 1;
  const chartWidth = 320;
  const chartHeight = 80;
  const points = CHART_DATA_28D.map((v, i) => {
    const x = (i / (CHART_DATA_28D.length - 1)) * chartWidth;
    const y = chartHeight - ((v - chartMin) / chartRange) * chartHeight;
    return `${x},${y}`;
  }).join(" ");

  return (
    <Box sx={{ bgcolor: "#111B21", minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <AppToolbar title="Insights" onBack={() => navigate("ChannelInfoScreen")} />

      <Box sx={{ overflowY: "auto", flex: 1, pb: 4 }}>
        {/* Period Selector */}
        <Box sx={{ px: 2, pt: 2 }}>
          <Tabs
            value={PERIODS.indexOf(period)}
            onChange={(_, v) => setPeriod(PERIODS[v])}
            sx={{
              bgcolor: "#1f2c34",
              borderRadius: 2,
              minHeight: 40,
              "& .MuiTab-root": { color: "#8696a0", minHeight: 40, fontSize: "0.82rem", textTransform: "none" },
              "& .Mui-selected": { color: "#00a884" },
              "& .MuiTabs-indicator": { bgcolor: "#00a884" },
            }}
          >
            {PERIODS.map((p) => (
              <Tab key={p} label={PERIOD_LABELS[p]} />
            ))}
          </Tabs>
        </Box>

        {/* Summary Cards */}
        <Box sx={{ display: "flex", gap: 1.5, px: 2, pt: 2 }}>
          {[
            { icon: <PeopleIcon sx={{ color: "#00a884", fontSize: 22 }} />, label: "Followers", value: formatNum(stats.followers), sub: `+${formatNum(stats.followerGrowth)} this period` },
            { icon: <SendIcon sx={{ color: "#00a884", fontSize: 22 }} />, label: "Updates sent", value: stats.updatesSent.toString(), sub: `In last ${PERIOD_LABELS[period]}` },
            { icon: <VisibilityIcon sx={{ color: "#00a884", fontSize: 22 }} />, label: "Total reach", value: formatNum(stats.totalReach), sub: "Unique viewers" },
          ].map((card) => (
            <Box
              key={card.label}
              sx={{
                flex: 1,
                bgcolor: "#1f2c34",
                borderRadius: 2,
                p: 1.5,
                display: "flex",
                flexDirection: "column",
                gap: 0.5,
              }}
            >
              {card.icon}
              <Typography sx={{ color: "#e9edef", fontWeight: 700, fontSize: "1.1rem" }}>
                {card.value}
              </Typography>
              <Typography sx={{ color: "#8696a0", fontSize: "0.7rem" }}>{card.label}</Typography>
              <Typography sx={{ color: "#3b5960", fontSize: "0.65rem" }}>{card.sub}</Typography>
            </Box>
          ))}
        </Box>

        {/* Growth Chart */}
        <Box sx={{ px: 2, pt: 2.5, pb: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <TrendingUpIcon sx={{ color: "#00a884", fontSize: 18 }} />
            <Typography sx={{ color: "#e9edef", fontWeight: 600, fontSize: "0.9rem" }}>
              Follower growth
            </Typography>
          </Box>
          <Box sx={{ bgcolor: "#1f2c34", borderRadius: 2, p: 2, overflowX: "auto" }}>
            <svg width="100%" viewBox={`0 0 ${chartWidth} ${chartHeight + 10}`} preserveAspectRatio="none" style={{ display: "block" }}>
              <polyline
                fill="none"
                stroke="#00a884"
                strokeWidth="2"
                points={points}
              />
              <polyline
                fill="rgba(0,168,132,0.12)"
                stroke="none"
                points={`0,${chartHeight} ${points} ${chartWidth},${chartHeight}`}
              />
            </svg>
            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.5 }}>
              <Typography sx={{ color: "#8696a0", fontSize: "0.65rem" }}>28 days ago</Typography>
              <Typography sx={{ color: "#8696a0", fontSize: "0.65rem" }}>Today</Typography>
            </Box>
          </Box>
        </Box>

        {/* Posts Performance */}
        <Box sx={{ px: 2, pt: 2 }}>
          <Typography sx={{ color: "#00a884", fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, mb: 1 }}>
            Recent updates
          </Typography>
        </Box>
        <List disablePadding>
          {POSTS.map((post, i) => (
            <Box key={post.id}>
              <ListItem
                component="div"
                onClick={() => navigate("ChannelInfoScreen")}
                sx={{ px: 2, py: 1.5, cursor: "pointer", "&:hover": { bgcolor: "#1f2c34" } }}
              >
                <Avatar
                  variant="rounded"
                  src={post.thumb}
                  sx={{ width: 52, height: 52, mr: 2, borderRadius: 1.5 }}
                />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ color: "#e9edef", fontWeight: 500, fontSize: "0.92rem", mb: 0.3 }} noWrap>
                    {post.title}
                  </Typography>
                  <Typography sx={{ color: "#8696a0", fontSize: "0.78rem" }}>
                    {post.date}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 0.4 }}>
                  <Chip
                    icon={<VisibilityIcon sx={{ fontSize: "14px !important", color: "#00a884 !important" }} />}
                    label={formatNum(post.views)}
                    size="small"
                    sx={{ bgcolor: "#1f2c34", color: "#e9edef", fontSize: "0.72rem", height: 22, border: "1px solid #2a3942" }}
                  />
                  <Typography sx={{ color: "#8696a0", fontSize: "0.7rem" }}>
                    {formatNum(post.reactions)} reactions
                  </Typography>
                </Box>
              </ListItem>
              {i < POSTS.length - 1 && <Divider sx={{ borderColor: "#2a3942", ml: 9 }} />}
            </Box>
          ))}
        </List>
      </Box>
    </Box>
  );
}