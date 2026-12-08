import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { NoticeStack } from "./src/notice/NoticeStack";
import { theme } from "./src/notice/theme";
import { NoticePinProvider } from "./src/notice/useNoticePin";

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.field,
    card: theme.field,
    primary: theme.mark,
    text: "#FFFFFF",
    border: theme.board,
    notification: theme.mark,
  },
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: theme.field }}>
      <SafeAreaProvider>
        <NoticePinProvider>
          <NavigationContainer theme={navigationTheme}>
            <StatusBar style="light" />
            <NoticeStack />
          </NavigationContainer>
        </NoticePinProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
