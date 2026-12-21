import { useCallback, useState } from "react";
import { Text } from "react-native";
import { useFocusEffect } from "expo-router";
import { apiRetry } from "@/src/api";
import { colors } from "@/src/theme";
import { Card, Muted, Screen } from "@/src/ui";

type ListenPayload = {
  reading: { reference: string; text: string; plain: string } | null;
  rooms: { id: string; title: string; reference: string; people: number; open: boolean }[];
  tracks: { id: string; name: string; group: string; blurb: string }[];
};

export default function ListenScreen() {
  const [data, setData] = useState<ListenPayload | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setData(await apiRetry<ListenPayload>("/api/v1/listen"));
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
      <Muted>A shared reading, whenever you are ready. Nothing here is recorded.</Muted>
      {message ? <Muted>{message}</Muted> : null}
      {data?.reading ? (
        <Card>
          <Text style={{ color: colors.gold, fontWeight: "700" }}>{data.reading.reference}</Text>
          <Text style={{ color: colors.ink, fontSize: 18, lineHeight: 26 }}>{data.reading.plain || data.reading.text}</Text>
        </Card>
      ) : null}
      <Text style={{ fontSize: 22, fontWeight: "700", color: colors.ink }}>Rooms</Text>
      {data && data.rooms.length === 0 ? <Muted>No shared room yet.</Muted> : null}
      {data?.rooms.map((room) => (
        <Card key={room.id}>
          <Text style={{ fontSize: 17, fontWeight: "600", color: colors.ink }}>{room.title}</Text>
          <Muted>{room.reference}{room.open ? " · open" : ""}</Muted>
        </Card>
      ))}
      <Text style={{ fontSize: 22, fontWeight: "700", color: colors.ink }}>Music</Text>
      {data?.tracks.map((track) => (
        <Card key={track.id}>
          <Text style={{ fontWeight: "600", color: colors.ink }}>{track.name}</Text>
          <Muted>{track.group} · {track.blurb}</Muted>
        </Card>
      ))}
    </Screen>
  );
}
