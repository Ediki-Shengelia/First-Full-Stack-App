import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "test@test.com",
    password: "password",
  });

  const [err, setErr] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");

    try {
      console.log("SUBMIT", form);
      await login(form);
      console.log("LOGIN OK");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.log("LOGIN ERROR:", error);
      setErr(error?.response?.data?.message || "Login failed");
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8 }}>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="email"
        />
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="password"
        />
        <button type="submit">Login</button>
      </form>

      {err ? <p style={{ marginTop: 12 }}>{err}</p> : null}
    </div>
  );
}
