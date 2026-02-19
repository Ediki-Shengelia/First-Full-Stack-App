import { useState } from "react";

export default function PostForm({ onCreate, creating }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  async function submit(e) {
    e.preventDefault();
    await onCreate({ title, body });
    setTitle("");
    setBody("");
  }

  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 420 }}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="title" />
      <input value={body} onChange={(e) => setBody(e.target.value)} placeholder="body" />
      <button disabled={creating} type="submit">
        {creating ? "Creating..." : "Create"}
      </button>
    </form>
  );
}
