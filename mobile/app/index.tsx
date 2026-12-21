import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Redirect } from "expo-router";
import { useSession } from "@/src/session";
import { colors } from "@/src/theme";

export default function Index() {
  const { ready, token } = useSession();
  if (!ready) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator color={colors.navy} />
        <Text style={styles.text}>Opening Easy Yoke</Text>
      </View>
    );
  }
  return <Redirect href={token ? "/(tabs)/feed" : "/(auth)/login"} />;
}

const styles = StyleSheet.create({
  boot: { flex: 1, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center", gap: 12 },
  text: { color: colors.navy, fontSize: 17 },
});
