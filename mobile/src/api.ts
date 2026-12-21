import { apiUrl } from "@/src/theme";

type WakeListener = (waking: boolean) => void;
const listeners = new Set<WakeListener>();
let waking = false;

export function subscribeWaking(listener: WakeListener) {
  listeners.add(listener);
  listener(waking);
  return () => {
    listeners.delete(listener);
  };
}

function setWaking(next: boolean) {
  waking = next;
  listeners.forEach((listener) => listener(next));
}

let token: string | null = null;

export function setApiToken(value: string | null) {
  token = value;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (!headers.has("Content-Type") && init?.body) headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const slow = setTimeout(() => setWaking(true), 2500);
  try {
    const response = await fetch(`${apiUrl}${path}`, { ...init, headers });
    const data = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) throw new ApiError(data.error || "The room could not answer just now.", response.status);
    return data as T;
  } catch (error) {
    if (!(error instanceof ApiError)) setWaking(true);
    throw error;
  } finally {
    clearTimeout(slow);
  }
}

export async function apiRetry<T>(path: string, init?: RequestInit): Promise<T> {
  let last: unknown;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      const result = await api<T>(path, init);
      setWaking(false);
      return result;
    } catch (error) {
      last = error;
      if (error instanceof ApiError && error.status < 500 && error.status !== 0) throw error;
      setWaking(true);
      await delay(2500 + attempt * 2000);
    }
  }
  setWaking(false);
  if (last instanceof Error) throw last;
  throw new Error("The room is still waking up. You can try again in a moment.");
}

export type Note = {
  id: string;
  summary: string;
  details?: string | null;
  replyCount?: number;
  intent?: string;
  author?: string;
  authorId?: string;
  mine?: boolean;
  identity?: { name: string; region?: string };
  tags?: string[];
  createdAt?: string;
  hidden?: boolean;
  replies?: Reply[];
};

export type Reply = {
  id: string;
  body: string;
  author: string;
  authorId: string;
  mine?: boolean;
  kind: string;
};

export type Me = {
  user: { id: string; alias: string; displayName: string; email: string; region: string | null };
  blocked: { id: string; alias: string }[];
};
