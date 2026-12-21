import { useCallback, useState } from "react";
import { Text } from "react-native";
import { useFocusEffect } from "expo-router";
import { apiRetry } from "@/src/api";
import { colors } from "@/src/theme";
import { Card, Field, Muted, Screen } from "@/src/ui";

type Passage = { id: string; reference: string; text: string; plain: string };

export default function LibraryScreen() {
  const [q, setQ] = useState("");
  const [passages, setPassages] = useState<Passage[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async (query: string) => {
    const result = await apiRetry<{ passages: Passage[] }>(`/api/v1/library?q=${encodeURIComponent(query)}`);
    setPassages(result.passages);
  }, []);

  useFocusEffect(useCallback(() => { load("").catch((error: Error) => setMessage(error.message)); }, [load]));

  return (
    <Screen
      refreshing={refreshing}
      onRefresh={() => {
        setRefreshing(true);
        load(q).catch((error: Error) => setMessage(error.message)).finally(() => setRefreshing(false));
      }}
    >
      <Muted>King James Version, public domain, with plain words beside it.</Muted>
      <Field
        label="Find a passage"
        value={q}
        onChangeText={setQ}
        onSubmitEditing={() => void load(q).catch((error: Error) => setMessage(error.message))}
        returnKeyType="search"
      />
      {message ? <Muted>{message}</Muted> : null}
      {passages.map((passage) => (
        <Card key={passage.id}>
          <Text style={{ color: colors.navy, fontWeight: "700" }} onPress={() => setOpen(open === passage.id ? null : passage.id)}>
            {passage.reference}
          </Text>
          {open === passage.id ? (
            <>
              <Text style={{ color: colors.ink, lineHeight: 22 }}>{passage.text}</Text>
              {passage.plain ? <Muted>{passage.plain}</Muted> : null}
            </>
          ) : (
            <Muted>{passage.plain || passage.text}</Muted>
          )}
        </Card>
      ))}
    </Screen>
  );
}
