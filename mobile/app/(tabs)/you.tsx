import { useCallback, useState } from "react";
import { Text } from "react-native";
import * as Linking from "expo-linking";
import { useFocusEffect, useRouter } from "expo-router";
import { api, apiRetry, type Me } from "@/src/api";
import { useSession } from "@/src/session";
import { apiUrl, colors } from "@/src/theme";
import { Button, Card, Muted, Screen } from "@/src/ui";

export default function YouScreen() {
  const router = useRouter();
  const { signOut } = useSession();
  const [me, setMe] = useState<Me | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setMe(await apiRetry<Me>("/api/v1/me"));
  }, []);

  useFocusEffect(useCallback(() => { load().catch((error: Error) => setMessage(error.message)); }, [load]));

  async function unblock(id: string) {
    await api(`/api/v1/blocks/${id}`, { method: "DELETE" });
    await load();
  }

  async function remove() {
    await api("/api/v1/me", { method: "DELETE" });
    await signOut();
    router.replace("/(auth)/login");
  }

  return (
    <Screen
      refreshing={refreshing}
      onRefresh={() => {
        setRefreshing(true);
        load().catch((error: Error) => setMessage(error.message)).finally(() => setRefreshing(false));
      }}
    >
      <Text style={{ fontSize: 28, fontWeight: "700", color: colors.ink }}>{me?.user.alias ?? "You"}</Text>
      {me ? <Muted>{me.user.email}</Muted> : null}
      {message ? <Muted>{message}</Muted> : null}
      <Card>
        <Text style={{ fontSize: 17, fontWeight: "700", color: colors.ink }}>Blocked users</Text>
        {me && me.blocked.length === 0 ? <Muted>You have not blocked anyone.</Muted> : null}
        {me?.blocked.map((person) => (
          <Text key={person.id} style={{ color: colors.ink }}>
            {person.alias}{"  "}
            <Text style={{ color: colors.navy }} onPress={() => void unblock(person.id)}>Unblock</Text>
          </Text>
        ))}
      </Card>
      <Card>
        <Text style={{ fontSize: 17, fontWeight: "700", color: colors.ink }}>Legal and support</Text>
        <Text style={{ color: colors.navy }} onPress={() => void Linking.openURL(`${apiUrl}/privacy`)}>Privacy</Text>
        <Text style={{ color: colors.navy }} onPress={() => void Linking.openURL(`${apiUrl}/terms`)}>Community Guidelines</Text>
        <Text style={{ color: colors.navy }} onPress={() => void Linking.openURL(`${apiUrl}/support`)}>Support</Text>
        <Text style={{ color: colors.navy }} onPress={() => void Linking.openURL(`${apiUrl}/help`)}>Help</Text>
      </Card>
      <Card>
        {confirm ? (
          <>
            <Muted>This permanently deletes your account, your notes, your replies, and the rest of your personal data. You will be signed out. It cannot be undone.</Muted>
            <Button label="Delete permanently" onPress={() => void remove()} />
            <Button label="Keep my account" quiet onPress={() => setConfirm(false)} />
          </>
        ) : (
          <Text style={{ color: colors.danger, fontSize: 16 }} onPress={() => setConfirm(true)}>Delete my account</Text>
        )}
      </Card>
      <Button label="Leave" quiet onPress={() => void signOut().then(() => router.replace("/(auth)/login"))} />
    </Screen>
  );
}
