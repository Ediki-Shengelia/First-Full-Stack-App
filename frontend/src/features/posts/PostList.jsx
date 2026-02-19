export default function PostList({ posts, onDelete, deletingId }) {
  return (
    <div style={{ marginTop: 20, display: "grid", gap: 10 }}>
      {posts.map((post) => (
        <div key={post.id} style={{ border: "1px solid #ccc", padding: 12 }}>
          <p>{post.id}</p>
          <h3>{post.title}</h3>
          <p>{post.body}</p>

          <button disabled={deletingId === post.id} onClick={() => onDelete(post.id)}>
            {deletingId === post.id ? "Deleting..." : "Delete"}
          </button>
        </div>
      ))}
    </div>
  );
}
