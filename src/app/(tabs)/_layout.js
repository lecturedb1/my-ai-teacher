import { Tabs } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { tabItems } from "../../data";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom - 8, 0);

  return (
    <Tabs
      screenOptions={{
        sceneStyle: { backgroundColor: "#ECECF3" },
        tabBarActiveTintColor: "#6B5DE7",
        tabBarInactiveTintColor: "#989BAD",
        tabBarStyle: {
          height: (Platform.OS === "web" ? 64 : 48) + bottomPadding,
          paddingTop: 6,
          paddingBottom: bottomPadding,
        },
      }}
    >
      {tabItems.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color }) => (
              <SymbolView name={tab.icon} size={23} tintColor={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
