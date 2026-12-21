import { useState } from "react";
import { Text } from "react-native";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { api, ApiError } from "@/src/api";
import { useSession } from "@/src/session";
import { apiUrl, colors } from "@/src/theme";
import { Button, Field, Muted, Screen } from "@/src/ui";

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function enter() {
    setError("");
    try {
      const result = await api<{ token: string }>("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      await signIn(result.token);
      router.replace("/(tabs)/feed");
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "The room is waking up. You can try again in a moment.");
    }
  }

  return (
    <Screen>
      <Text style={{ fontSize: 28, color: colors.ink, fontWeight: "700" }}>Easy Yoke</Text>
      <Muted>For my yoke is easy, and my burden is light.</Muted>
      <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      {error ? <Text style={{ color: colors.danger }}>{error}</Text> : null}
      <Button label="Enter" onPress={() => void enter()} />
      <Button label="Create a quiet name" quiet onPress={() => router.push("/(auth)/signup")} />
      <Muted>
        <Text style={{ color: colors.navy }} onPress={() => void Linking.openURL(`${apiUrl}/privacy`)}>Privacy</Text>
        {"  "}
        <Text style={{ color: colors.navy }} onPress={() => void Linking.openURL(`${apiUrl}/terms`)}>Community Guidelines</Text>
        {"  "}
        <Text style={{ color: colors.navy }} onPress={() => void Linking.openURL(`${apiUrl}/support`)}>Support</Text>
      </Muted>
    </Screen>
  );
}
