import { useState, useEffect } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import ChatIcon from "@mui/icons-material/Chat";
import NotificationsIcon from "@mui/icons-material/Notifications";

import BackupStorageScreen from "./screens/BackupStorageScreen";
import EncryptedBackupSetupScreen from "./screens/EncryptedBackupSetupScreen";
import BackupPasswordScreen from "./screens/BackupPasswordScreen";
import RestoreBackupScreen from "./screens/RestoreBackupScreen";
import BusinessDirectoryScreen from "./screens/BusinessDirectoryScreen";
import BusinessDirectorySearchScreen from "./screens/BusinessDirectorySearchScreen";
import BusinessDirectoryContextualSearchScreen from "./screens/BusinessDirectoryContextualSearchScreen";
import FilterBottomSheetScreen from "./screens/FilterBottomSheetScreen";
import DialerScreen from "./screens/DialerScreen";
import ChannelInfoScreen from "./screens/ChannelInfoScreen";
import ChannelEditScreen from "./screens/ChannelEditScreen";
import ChannelInsightsScreen from "./screens/ChannelInsightsScreen";
import SelectChannelOwnerScreen from "./screens/SelectChannelOwnerScreen";
import ChannelMembersSearchScreen from "./screens/ChannelMembersSearchScreen";
import CommunityHomeScreen from "./screens/CommunityHomeScreen";
import GroupInfoScreen from "./screens/GroupInfoScreen";
import CreateGroupScreen from "./screens/CreateGroupScreen";
import ContactsHubScreen from "./screens/ContactsHubScreen";
import ContactDetailScreen from "./screens/ContactDetailScreen";
import MediaGalleryScreen from "./screens/MediaGalleryScreen";
import MediaEditorScreen from "./screens/MediaEditorScreen";
import MediaPickerScreen from "./screens/MediaPickerScreen";
import HomeScreen from "./screens/HomeScreen";
import MessageSearchScreen from "./screens/MessageSearchScreen";
import WelcomeScreen from "./screens/WelcomeScreen";
import ConversationScreen from "./screens/ConversationScreen";
import EditMessageScreen from "./screens/EditMessageScreen";
import MessageContextScreen from "./screens/MessageContextScreen";
import MetaAIThreadsScreen from "./screens/MetaAIThreadsScreen";
import MetaAIChatScreen from "./screens/MetaAIChatScreen";
import MetaAIEntryScreen from "./screens/MetaAIEntryScreen";
import DeleteAccountScreen from "./screens/DeleteAccountScreen";
import PaymentHomeScreen from "./screens/PaymentHomeScreen";
import PaymentSendScreen from "./screens/PaymentSendScreen";
import PaymentTransactionScreen from "./screens/PaymentTransactionScreen";
import PrivacyCheckupScreen from "./screens/PrivacyCheckupScreen";
import PrivacySettingsScreen from "./screens/PrivacySettingsScreen";
import BlockedContactsScreen from "./screens/BlockedContactsScreen";
import TwoStepVerificationScreen from "./screens/TwoStepVerificationScreen";
import ChatLockSettingsScreen from "./screens/ChatLockSettingsScreen";
import CreateSecretCodeScreen from "./screens/CreateSecretCodeScreen";
import ConfirmSecretCodeScreen from "./screens/ConfirmSecretCodeScreen";
import MyProfileScreen from "./screens/MyProfileScreen";
import UsernameEditScreen from "./screens/UsernameEditScreen";
import AvatarEditorScreen from "./screens/AvatarEditorScreen";
import PhoneVerificationScreen from "./screens/PhoneVerificationScreen";
import OTPScreen from "./screens/OTPScreen";
import ProfileSetupScreen from "./screens/ProfileSetupScreen";
import MoveAccountScreen from "./screens/MoveAccountScreen";
import SecureAccountScreen from "./screens/SecureAccountScreen";
import SecureAccount2FAScreen from "./screens/SecureAccount2FAScreen";
import SettingsScreen from "./screens/SettingsScreen";
import AppearanceSettingsScreen from "./screens/AppearanceSettingsScreen";
import NotificationSettingsScreen from "./screens/NotificationSettingsScreen";
import StatusViewerScreen from "./screens/StatusViewerScreen";
import StatusFeedScreen from "./screens/StatusFeedScreen";
import ContactUsScreen from "./screens/ContactUsScreen";
import ReportProblemScreen from "./screens/ReportProblemScreen";
import HelpCenterScreen from "./screens/HelpCenterScreen";

const SCREENS: Record<string, React.FC<{ navigate: (screen: string) => void }>> = {
  "BackupStorageScreen": BackupStorageScreen,
  "EncryptedBackupSetupScreen": EncryptedBackupSetupScreen,
  "BackupPasswordScreen": BackupPasswordScreen,
  "RestoreBackupScreen": RestoreBackupScreen,
  "BusinessDirectoryScreen": BusinessDirectoryScreen,
  "BusinessDirectorySearchScreen": BusinessDirectorySearchScreen,
  "BusinessDirectoryContextualSearchScreen": BusinessDirectoryContextualSearchScreen,
  "FilterBottomSheetScreen": FilterBottomSheetScreen,
  "DialerScreen": DialerScreen,
  "ChannelInfoScreen": ChannelInfoScreen,
  "ChannelEditScreen": ChannelEditScreen,
  "ChannelInsightsScreen": ChannelInsightsScreen,
  "SelectChannelOwnerScreen": SelectChannelOwnerScreen,
  "ChannelMembersSearchScreen": ChannelMembersSearchScreen,
  "CommunityHomeScreen": CommunityHomeScreen,
  "GroupInfoScreen": GroupInfoScreen,
  "CreateGroupScreen": CreateGroupScreen,
  "ContactsHubScreen": ContactsHubScreen,
  "ContactDetailScreen": ContactDetailScreen,
  "MediaGalleryScreen": MediaGalleryScreen,
  "MediaEditorScreen": MediaEditorScreen,
  "MediaPickerScreen": MediaPickerScreen,
  "HomeScreen": HomeScreen,
  "MessageSearchScreen": MessageSearchScreen,
  "WelcomeScreen": WelcomeScreen,
  "ConversationScreen": ConversationScreen,
  "EditMessageScreen": EditMessageScreen,
  "MessageContextScreen": MessageContextScreen,
  "MetaAIThreadsScreen": MetaAIThreadsScreen,
  "MetaAIChatScreen": MetaAIChatScreen,
  "MetaAIEntryScreen": MetaAIEntryScreen,
  "DeleteAccountScreen": DeleteAccountScreen,
  "PaymentHomeScreen": PaymentHomeScreen,
  "PaymentSendScreen": PaymentSendScreen,
  "PaymentTransactionScreen": PaymentTransactionScreen,
  "PrivacyCheckupScreen": PrivacyCheckupScreen,
  "PrivacySettingsScreen": PrivacySettingsScreen,
  "BlockedContactsScreen": BlockedContactsScreen,
  "TwoStepVerificationScreen": TwoStepVerificationScreen,
  "ChatLockSettingsScreen": ChatLockSettingsScreen,
  "CreateSecretCodeScreen": CreateSecretCodeScreen,
  "ConfirmSecretCodeScreen": ConfirmSecretCodeScreen,
  "MyProfileScreen": MyProfileScreen,
  "UsernameEditScreen": UsernameEditScreen,
  "AvatarEditorScreen": AvatarEditorScreen,
  "PhoneVerificationScreen": PhoneVerificationScreen,
  "OTPScreen": OTPScreen,
  "ProfileSetupScreen": ProfileSetupScreen,
  "MoveAccountScreen": MoveAccountScreen,
  "SecureAccountScreen": SecureAccountScreen,
  "SecureAccount2FAScreen": SecureAccount2FAScreen,
  "SettingsScreen": SettingsScreen,
  "AppearanceSettingsScreen": AppearanceSettingsScreen,
  "NotificationSettingsScreen": NotificationSettingsScreen,
  "StatusViewerScreen": StatusViewerScreen,
  "StatusFeedScreen": StatusFeedScreen,
  "ContactUsScreen": ContactUsScreen,
  "ReportProblemScreen": ReportProblemScreen,
  "HelpCenterScreen": HelpCenterScreen,
};

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#1DB954" },
    background: { default: "#121212", paper: "#1E1E1E" },
  },
  typography: { fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" },
});

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(() => {
    const p = new URLSearchParams(window.location.search).get("screen");
    return p && SCREENS[p] ? p : "WelcomeScreen";
  });

  const bottomTabs = ["HomeScreen","StatusFeedScreen"];

  const safeNavigate = (s: string) => {
    setCurrentScreen(SCREENS[s] ? s : "WelcomeScreen");
    window.parent.postMessage({ type: "screen-changed", screen: s }, "*");
  };

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === "navigate" && e.data.screen) {
        safeNavigate(e.data.screen);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  const ScreenComponent = SCREENS[currentScreen] || SCREENS["WelcomeScreen"];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100dvh", bgcolor: "background.default", maxWidth: 430, mx: "auto", position: "relative" }}>
        {ScreenComponent && <ScreenComponent navigate={safeNavigate} />}
        {bottomTabs.includes(currentScreen) && (
          <Box sx={{ position: "fixed", bottom: 0, left: 0, right: 0, display: "flex", justifyContent: "center", bgcolor: "background.paper", borderTop: "1px solid rgba(255,255,255,0.12)", zIndex: 10 }}>
            <Box sx={{ display: "flex", maxWidth: 430, width: "100%", justifyContent: "space-around" }}>
              {bottomTabs.map((tab: string) => {
                const tabMeta: Record<string, { icon: React.ReactNode; label: string }> = { "HomeScreen": { icon: <ChatIcon />, label: "Chats" }, "StatusFeedScreen": { icon: <NotificationsIcon />, label: "Updates" } };
                const meta = tabMeta[tab] || { icon: null, label: tab.replace("Screen", "") };
                return (
                  <Box key={tab} onClick={() => safeNavigate(tab)} sx={{ py: 1, px: 2, cursor: "pointer", opacity: currentScreen === tab ? 1 : 0.5, borderTop: currentScreen === tab ? "2px solid" : "2px solid transparent", borderColor: "primary.main", minHeight: 56, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 0.5 }}>
                    <Box sx={{ fontSize: 22, display: "flex" }}>{meta.icon}</Box>
                    <Box sx={{ fontSize: 10 }}>{meta.label}</Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}
      </Box>
    </ThemeProvider>
  );
}
