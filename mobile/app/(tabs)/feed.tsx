import { useCallback, useState } from "react";
import { Pressable, Text } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { api, apiRetry, type Note } from "@/src/api";
import { colors } from "@/src/theme";
import { Button, Card, Field, Muted, Screen } from "@/src/ui";

export default function FeedScreen() {
  const router = useRouter();
  const [notes, setNotes] = useState<Note[]>([]);
  const [summary, setSummary] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    const page = await apiRetry<{ posts: Note[] }>("/api/v1/feed");
    setNotes(page.posts);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load().catch((error: Error) => setMessage(error.message));
    }, [load]),
  );

  async function refresh() {
    setRefreshing(true);
    try {
      await load();
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "The room is still waking up.");
    } finally {
      setRefreshing(false);
    }
  }

  async function share() {
    setMessage("");
    try {
      await api("/api/v1/posts", {
        method: "POST",
        body: JSON.stringify({ summary, intent: "share", anonymous: true }),
      });
      setSummary("");
      await load();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "That note was not shared.");
    }
  }

  return (
    <Screen onRefresh={() => void refresh()} refreshing={refreshing}>
      <Card>
        <Field label="A short note" value={summary} onChangeText={setSummary} multiline />
        <Button label="Share" onPress={() => void share()} />
      </Card>
      {message ? <Muted>{message}</Muted> : null}
      {notes.length === 0 ? <Muted>No notes yet. When someone shares, it will be here.</Muted> : null}
      {notes.map((note) => (
        <Pressable key={note.id} onPress={() => router.push(`/note/${note.id}`)}>
          <Card>
            <Text style={{ color: colors.navy, fontWeight: "600" }}>{note.identity?.name ?? "Quiet name"}</Text>
            <Text style={{ color: colors.ink, fontSize: 18, lineHeight: 24 }}>{note.summary}</Text>
            <Muted>{note.replyCount ?? 0} {(note.replyCount ?? 0) === 1 ? "reply" : "replies"}</Muted>
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}
