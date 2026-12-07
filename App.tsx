import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { RootStack } from "./src/notice/RootStack";
import { theme } from "./src/notice/theme";
import { NoticePinProvider } from "./src/notice/useNoticePin";

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.field,
    card: theme.field,
    primary: theme.mark,
    text: theme.ink,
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
            <StatusBar style="dark" />
            <RootStack />
          </NavigationContainer>
        </NoticePinProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
