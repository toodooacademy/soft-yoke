import { Tabs } from "expo-router";
import { SymbolView, type SFSymbol } from "expo-symbols";
import * as Haptics from "expo-haptics";
import { colors } from "@/src/theme";

const tabs: { name: string; title: string; symbol: SFSymbol }[] = [
  { name: "feed", title: "Feed", symbol: "house" },
  { name: "circles", title: "Circles", symbol: "person.2" },
  { name: "listen", title: "Listen", symbol: "book" },
  { name: "library", title: "Library", symbol: "books.vertical" },
  { name: "you", title: "You", symbol: "person" },
];

export default function TabsLayout() {
  return (
    <Tabs
      screenListeners={{
        tabPress: () => {
          void Haptics.selectionAsync();
        },
      }}
      screenOptions={{
        headerStyle: { backgroundColor: colors.paper },
        headerShadowVisible: false,
        headerTintColor: colors.navy,
        tabBarStyle: { backgroundColor: colors.paper, borderTopColor: colors.line },
        tabBarActiveTintColor: colors.navy,
        tabBarInactiveTintColor: "#8E8E93",
        sceneStyle: { backgroundColor: colors.paper },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color }) => <SymbolView name={tab.symbol} tintColor={color} size={24} />,
          }}
        />
      ))}
    </Tabs>
  );
}
