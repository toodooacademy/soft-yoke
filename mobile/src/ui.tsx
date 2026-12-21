import { useEffect, useState, type ReactNode } from "react";
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";
import * as Haptics from "expo-haptics";
import { subscribeWaking } from "@/src/api";
import { colors } from "@/src/theme";

export function useWaking() {
  const [waking, setWaking] = useState(false);
  useEffect(() => {
    return subscribeWaking(setWaking);
  }, []);
  return waking;
}

export function WakingNote() {
  const waking = useWaking();
  if (!waking) return null;
  return (
    <View style={styles.waking}>
      <ActivityIndicator color={colors.gold} />
      <Text style={styles.wakingText}>The room is waking up. The free server rests when it is quiet. This usually settles within a minute.</Text>
    </View>
  );
}

export function Screen({
  children,
  onRefresh,
  refreshing = false,
}: {
  children: ReactNode;
  onRefresh?: () => void;
  refreshing?: boolean;
}) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      refreshControl={onRefresh ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.navy} /> : undefined}
    >
      <WakingNote />
      {children}
    </ScrollView>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput placeholderTextColor={colors.faint} style={styles.input} {...props} />
    </View>
  );
}

export function Button({ label, onPress, quiet = false }: { label: string; onPress: () => void; quiet?: boolean }) {
  return (
    <Pressable
      onPress={() => {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={[styles.button, quiet ? styles.buttonQuiet : null]}
    >
      <Text style={[styles.buttonText, quiet ? styles.buttonTextQuiet : null]}>{label}</Text>
    </Pressable>
  );
}

export function Muted({ children }: { children: ReactNode }) {
  return <Text style={styles.muted}>{children}</Text>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { padding: 20, paddingBottom: 40, gap: 14 },
  waking: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 12,
  },
  wakingText: { flex: 1, color: colors.muted, fontSize: 14, lineHeight: 19 },
  card: { backgroundColor: colors.white, borderRadius: 18, padding: 16, gap: 8 },
  field: { gap: 6 },
  label: { color: colors.muted, fontSize: 13 },
  input: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.ink,
  },
  button: { backgroundColor: colors.navy, borderRadius: 999, minHeight: 46, alignItems: "center", justifyContent: "center", paddingHorizontal: 16 },
  buttonQuiet: { backgroundColor: colors.white },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: "600" },
  buttonTextQuiet: { color: colors.navy },
  muted: { color: colors.muted, fontSize: 15, lineHeight: 21 },
});
