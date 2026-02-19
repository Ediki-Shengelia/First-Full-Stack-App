import { useEffect, useState } from "react";
import { postsApi } from "./temp";
import { getErrorMessage } from "../../lib/errors";

export function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function fetchPosts() {
    setLoading(true);
    setErr("");
    try {
      const res = await postsApi.list();
      setPosts(res.data.data ?? res.data);
    } catch (e) {
      setErr(getErrorMessage(e, "Failed to load posts"));
    } finally {
      setLoading(false);
    }
  }

  async function createPost(payload) {
    setErr("");
    const res = await postsApi.create(payload);
    const newPost = res.data.data ?? res.data;
    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  }

  async function deletePost(id) {
    setErr("");
    await postsApi.remove(id);
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  return { posts, loading, err, setErr, fetchPosts, createPost, deletePost };
}
