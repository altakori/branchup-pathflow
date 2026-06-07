const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, "") || "http://localhost:3000";

type FetchOptions = RequestInit & { path: string };

async function request<T>({ path, ...init }: FetchOptions): Promise<T> {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const message = await res.text().catch(() => res.statusText);
    throw new Error(message || `Request failed (${res.status})`);
  }

  return res.json() as Promise<T>;
}

export interface ProgressPayload {
  streak: number;
  xp: number;
  lastLessonCompletedAt: string | null;
  totalLessonsCompleted: number;
}

export interface LessonCompleteResponse {
  message: string;
  lesson: {
    id: string;
    title: string;
    type: string;
    xpReward: number;
    status?: string;
  };
  xpEarned: number;
  progress: ProgressPayload;
}

export function fetchProgress() {
  return request<ProgressPayload>({ path: "/progress" });
}

export function completeLesson(lessonId: string | number, xpEarned?: number) {
  return request<LessonCompleteResponse>({
    path: "/lessons/complete",
    method: "POST",
    body: JSON.stringify({
      lessonId: String(lessonId),
      ...(typeof xpEarned === "number" ? { xpEarned } : {}),
    }),
  });
}
