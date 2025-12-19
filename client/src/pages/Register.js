import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !password || !confirm) {
      alert("Сите полиња се задолжителни.");
      return;
    }

    if (password !== confirm) {
      alert("Лозинките не се совпаѓаат.");
      return;
    }

    const usersJson = localStorage.getItem("users");
    const users = usersJson ? JSON.parse(usersJson) : [];

    const exists = users.find((u) => u.email === email);
    if (exists) {
      alert("Веќе постои корисник со овој email.");
      return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Успешна регистрација. Сега најавете се.");
    navigate("/login");
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Регистрација</h1>
        <p>
          Регистрацијата креира обичен корисник кој може да ги прегледува
          настаните по најава.
        </p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-row">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div className="form-row">
          <label className="form-label">Лозинка</label>
          <input
            className="form-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Минимум 4 карактери"
          />
        </div>

        <div className="form-row">
          <label className="form-label">Потврда на лозинка</label>
          <input
            className="form-input"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Потврдете ја лозинката"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Регистрирај се
        </button>
      </form>
    </div>
  );
}
