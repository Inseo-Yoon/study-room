/**
 * api.ts — 백엔드 API 호출 유틸리티
 *
 * 모든 fetch 요청은 이 파일의 함수를 통해 보낸다.
 * Authorization 헤더는 localStorage의 토큰을 자동으로 첨부한다.
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("access_token");
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: "요청 실패" }));
    throw new Error(error.detail ?? "요청 실패");
  }

  return res.json();
}

// ── Auth ──
export const authApi = {
  signup: (body: {
    email: string;
    username: string;
    password: string;
    nickname: string;
  }) => request("/auth/signup", { method: "POST", body: JSON.stringify(body) }),

  login: (body: { email: string; password: string }) =>
    request<{ access_token: string; token_type: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  me: () =>
    request<{
      id: number;
      email: string;
      username: string;
      nickname: string;
      role: string;
    }>("/auth/me"),
};

// ── Posts ──
export const postsApi = {
  getAll: () =>
    request<
      {
        id: number;
        title: string;
        content: string;
        nickname: string;
        view_count: number;
        like_count: number;
        created_at: string;
      }[]
    >("/posts/"),

  getOne: (id: number) => request(`/posts/${id}`),

  create: (body: { title: string; content: string }) =>
    request("/posts/", { method: "POST", body: JSON.stringify(body) }),

  remove: (id: number) => request(`/posts/${id}`, { method: "DELETE" }),

  toggleLike: (id: number) =>
    request(`/posts/${id}/like`, { method: "POST" }),
};

// ── Study Rooms ──
export const roomsApi = {
  getAll: () => request("/rooms/"),
  reserve: (roomId: number, body: { start_time: string; end_time: string }) =>
    request(`/rooms/${roomId}/reserve`, {
      method: "POST",
      body: JSON.stringify(body),
    }),
};
