import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { api, apiRetry, ApiError } from "@/src/api";
import { useSession } from "@/src/session";
import { apiUrl, colors } from "@/src/theme";
import { Button, Field, Muted, Screen } from "@/src/ui";

const questions = [
  { id: "rest", prompt: "What place feels like rest to you?" },
  { id: "meal", prompt: "What meal comforts you?" },
  { id: "word", prompt: "What kind word would a friend use for you?" },
  { id: "almost", prompt: "What quiet name almost became yours?" },
];

export default function SignupScreen() {
  const router = useRouter();
  const { signIn } = useSession();
  const [aliases, setAliases] = useState<string[]>(["Gentle Path"]);
  const [index, setIndex] = useState(0);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [question, setQuestion] = useState(questions[0].id);
  const [answer, setAnswer] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRetry<{ aliases: string[] }>("/api/v1/aliases")
      .then((result) => {
        if (result.aliases.length) setAliases(result.aliases);
      })
      .catch(() => undefined);
  }, []);

  const alias = aliases[index] ?? aliases[0];

  async function join() {
    setError("");
    if (!agree) {
      setError("Please agree to the Community Guidelines and the Privacy Policy.");
      return;
    }
    try {
      const result = await api<{ token: string }>("/api/v1/auth/signup", {
        method: "POST",
        body: JSON.stringify({
          displayName,
          email,
          password,
          alias,
          securityQuestion: question,
          securityAnswer: answer,
          agree: true,
        }),
      });
      await signIn(result.token);
      router.replace("/(tabs)/you");
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "The room is waking up. You can try again in a moment.");
    }
  }

  return (
    <Screen>
      <Field label="Your private name" value={displayName} onChangeText={setDisplayName} />
      <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <View style={{ backgroundColor: colors.white, borderRadius: 18, padding: 16, gap: 6 }}>
        <Muted>In the community you will be known as</Muted>
        <Text style={{ fontSize: 24, color: colors.ink, fontWeight: "700" }}>{alias}</Text>
        <Text style={{ color: colors.navy }} onPress={() => setIndex((value) => (value + 1) % aliases.length)}>
          Try another quiet name
        </Text>
      </View>
      <Muted>A recovery question. There is no email service here.</Muted>
      {questions.map((item) => (
        <Pressable key={item.id} onPress={() => setQuestion(item.id)}>
          <Text style={{ color: question === item.id ? colors.navy : colors.muted }}>{question === item.id ? "• " : ""}{item.prompt}</Text>
        </Pressable>
      ))}
      <Field label="Your answer" value={answer} onChangeText={setAnswer} autoCapitalize="none" />
      <Pressable onPress={() => setAgree((value) => !value)} style={{ flexDirection: "row", gap: 10 }}>
        <Text style={{ color: colors.navy, fontSize: 18 }}>{agree ? "☑" : "☐"}</Text>
        <Text style={{ flex: 1, color: colors.ink, fontSize: 15, lineHeight: 21 }}>
          I agree to the Community Guidelines & Terms and the Privacy Policy. Easy Yoke has zero tolerance for objectionable content or abusive users.
        </Text>
      </Pressable>
      <Text style={{ color: colors.navy }} onPress={() => void Linking.openURL(`${apiUrl}/terms`)}>Read the Community Guidelines</Text>
      <Text style={{ color: colors.navy }} onPress={() => void Linking.openURL(`${apiUrl}/privacy`)}>Read the Privacy Policy</Text>
      {error ? <Text style={{ color: colors.danger }}>{error}</Text> : null}
      <Button label="Join quietly" onPress={() => void join()} />
    </Screen>
  );
}
