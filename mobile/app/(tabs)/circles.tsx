import { useCallback, useState } from "react";
import { Text } from "react-native";
import { useFocusEffect } from "expo-router";
import { apiRetry } from "@/src/api";
import { colors } from "@/src/theme";
import { Card, Muted, Screen } from "@/src/ui";

type Circle = { id: string; name: string; intention: string; tag: string; members: number; joined: boolean };

export default function CirclesScreen() {
  const [circles, setCircles] = useState<Circle[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    const result = await apiRetry<{ circles: Circle[] }>("/api/v1/circles");
    setCircles(result.circles);
  }, []);

  useFocusEffect(useCallback(() => { load().catch((error: Error) => setMessage(error.message)); }, [load]));

  return (
    <Screen
      refreshing={refreshing}
      onRefresh={() => {
        setRefreshing(true);
        load().catch((error: Error) => setMessage(error.message)).finally(() => setRefreshing(false));
      }}
    >
      <Muted>Circles hold a few people under quiet names. A missed day is not a verdict.</Muted>
      {message ? <Muted>{message}</Muted> : null}
      {circles.length === 0 ? <Muted>No circles yet. One can wait until someone opens it.</Muted> : null}
      {circles.map((circle) => (
        <Card key={circle.id}>
          <Text style={{ fontSize: 18, fontWeight: "600", color: colors.ink }}>{circle.name}</Text>
          <Muted>{circle.tag} · {circle.members} {circle.members === 1 ? "person" : "people"}{circle.joined ? " · here" : ""}</Muted>
          <Text style={{ color: colors.ink, lineHeight: 21 }}>{circle.intention}</Text>
        </Card>
      ))}
    </Screen>
  );
}
