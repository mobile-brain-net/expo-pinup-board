import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { BoardScreen } from "./BoardScreen";
import { CardListScreen } from "./CardListScreen";
import { theme } from "./theme";

export type NoticeStackParams = {
  Board: undefined;
  CardList: undefined;
};

const Stack = createNativeStackNavigator<NoticeStackParams>();

export function RootStack() {
  return (
    <Stack.Navigator
      initialRouteName="Board"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.field },
      }}
    >
      <Stack.Screen name="Board" component={BoardScreen} />
      <Stack.Screen name="CardList" component={CardListScreen} />
    </Stack.Navigator>
  );
}
