import { useContext, useState } from "react";
import { AuthContext } from "../auth/AuthContext";
import { usePosts } from "../features/posts/usePosts";
import PostForm from "../features/posts/PostForm";
import PostList from "../features/posts/PostList";
import { getErrorMessage } from "../lib/errors";

export default function Dashboard() {
  const { logout } = useContext(AuthContext);
  const { posts, loading, err, setErr, createPost, deletePost } = usePosts();

  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  async function handleCreate(payload) {
    setErr("");
    setCreating(true);
    try {
      await createPost(payload);
    } catch (e) {
      setErr(getErrorMessage(e, "Failed to create post"));
    } finally {
      setCreating(false);
    }
  }

  async function handleDelete(id) {
    setErr("");
    setDeletingId(id);
    try {
      await deletePost(id);
    } catch (e) {
      setErr(getErrorMessage(e, "Failed to delete post"));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Posts</h2>
        <button onClick={logout}>Logout</button>
      </div>

      <PostForm onCreate={handleCreate} creating={creating} />

      {err ? <p style={{ marginTop: 12 }}>{err}</p> : null}
      {loading ? <p>Loading...</p> : null}

      <PostList posts={posts} onDelete={handleDelete} deletingId={deletingId} />
    </div>
  );
}
