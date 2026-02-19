import api from "../../lib/api";

export const postsApi = {
  list: () => api.get("/posts"),
  create: (payload) => api.post("/posts", payload),
  remove: (id) => api.delete(`/posts/${id}`),
};
