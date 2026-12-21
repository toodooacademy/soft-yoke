import { useCallback, useEffect, useState } from "react";
import { Share, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { api, apiRetry, type Note } from "@/src/api";
import { apiUrl, colors } from "@/src/theme";
import { Button, Card, Field, Muted, Screen } from "@/src/ui";

const reasons = ["This worried me", "Unkind or shaming", "Spam or promotion", "I think someone may be unsafe", "Something else"];

export default function NoteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [note, setNote] = useState<Note | null>(null);
  const [reply, setReply] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    if (!id) return;
    setNote(await apiRetry<Note>(`/api/v1/posts/${id}`));
  }, [id]);

  useEffect(() => {
    load().catch((error: Error) => setMessage(error.message));
  }, [load]);

  async function refresh() {
    setRefreshing(true);
    try {
      await load();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "The room is still waking up.");
    } finally {
      setRefreshing(false);
    }
  }

  async function sendReply() {
    if (!id) return;
    await api(`/api/v1/posts/${id}/replies`, {
      method: "POST",
      body: JSON.stringify({ body: reply, kind: "support", anonymous: true }),
    });
    setReply("");
    await load();
  }

  async function block(userId: string) {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    await api("/api/v1/blocks", { method: "POST", body: JSON.stringify({ userId }) });
    setMessage("Blocked. Their notes and replies are hidden for you.");
    await load();
  }

  async function report(targetType: "post" | "reply", targetId: string) {
    await api("/api/v1/reports", {
      method: "POST",
      body: JSON.stringify({ targetType, targetId, reason: reasons[0] }),
    });
    setMessage("Sent to caretakers.");
  }

  if (note?.hidden) {
    return (
      <Screen onRefresh={() => void refresh()} refreshing={refreshing}>
        <Card>
          <Text style={{ fontSize: 22, color: colors.ink }}>Hidden</Text>
          <Muted>You blocked this quiet name. Their notes and replies stay out of your view. You can undo this on You.</Muted>
        </Card>
      </Screen>
    );
  }

  return (
    <Screen onRefresh={() => void refresh()} refreshing={refreshing}>
      {message ? <Muted>{message}</Muted> : null}
      {note ? (
        <Card>
          <Text style={{ color: colors.navy, fontWeight: "700" }}>{note.author}</Text>
          <Text style={{ fontSize: 22, lineHeight: 28, color: colors.ink }}>{note.summary}</Text>
          {note.details ? <Text style={{ color: colors.ink, lineHeight: 22 }}>{note.details}</Text> : null}
          <Text style={{ color: colors.navy }} onPress={() => void Share.share({ message: `${note.summary}\n\n${apiUrl}/post/${note.id}` })}>
            Share
          </Text>
          {note.mine ? null : (
            <Text>
              <Text style={{ color: colors.muted }} onPress={() => note.authorId && void block(note.authorId)}>Block</Text>
              {"    "}
              <Text style={{ color: colors.muted }} onPress={() => void report("post", note.id)}>Report</Text>
            </Text>
          )}
        </Card>
      ) : (
        <Muted>Opening this note.</Muted>
      )}
      {note?.replies?.map((item) => (
        <Card key={item.id}>
          <Text style={{ fontWeight: "600", color: colors.ink }}>{item.author}</Text>
          <Text style={{ color: colors.ink, lineHeight: 22 }}>{item.body}</Text>
          {item.mine ? null : (
            <Text>
              <Text style={{ color: colors.muted }} onPress={() => void block(item.authorId)}>Block</Text>
              {"    "}
              <Text style={{ color: colors.muted }} onPress={() => void report("reply", item.id)}>Report</Text>
            </Text>
          )}
        </Card>
      ))}
      <Field label="A kind reply" value={reply} onChangeText={setReply} multiline />
      <Button label="Send" onPress={() => void sendReply().catch((error: Error) => setMessage(error.message))} />
    </Screen>
  );
}
