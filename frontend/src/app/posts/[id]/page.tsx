"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { postsApi } from "@/lib/api";

type Post = {
  id: number;
  title: string;
  content: string;
  nickname: string;
  view_count: number;
  like_count: number;
  created_at: string;
};

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);
  const [likeCount, setLikeCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    postsApi.getOne(Number(id)).then((data) => {
      const p = data as Post;
      setPost(p);
      setLikeCount(p.like_count);
      setLoading(false);
    });
  }, [id]);

  async function handleLike() {
    const res = (await postsApi.toggleLike(Number(id))) as { like_count: number };
    setLikeCount(res.like_count);
  }

  async function handleDelete() {
    if (!confirm("정말 삭제하시겠어요?")) return;
    await postsApi.remove(Number(id));
    router.push("/posts");
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <p className="text-center text-gray-400 py-16 text-sm">불러오는 중...</p>
      </div>
    );
  }

  if (!post) return null;

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <button
          onClick={() => router.back()}
          className="text-sm text-gray-400 hover:text-gray-700 mb-6 block"
        >
          ← 목록으로
        </button>

        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <h1 className="text-xl font-bold mb-2">{post.title}</h1>
          <div className="flex items-center gap-3 text-xs text-gray-400 mb-6">
            <span>{post.nickname}</span>
            <span>{new Date(post.created_at).toLocaleDateString("ko-KR")}</span>
            <span>조회 {post.view_count}</span>
          </div>

          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
            {post.content}
          </p>

          <div className="flex items-center justify-between mt-8 pt-4 border-t border-gray-100">
            <button
              onClick={handleLike}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 transition-colors"
            >
              ♡ 좋아요 {likeCount}
            </button>
            <button
              onClick={handleDelete}
              className="text-xs text-red-400 hover:text-red-600 transition-colors"
            >
              삭제
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
