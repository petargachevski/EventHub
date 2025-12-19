import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin, isAdmin, isUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();


  if (isAdmin || isUser) {
    navigate("/events");
  }

  function handleSubmit(e) {
    e.preventDefault();

    // 1. Проверка за админ
    if (email === "admin@test.com" && password === "admin123") {
      onLogin("admin");
      alert("Успешна најава како администратор.");
      navigate("/events");
      return;
    }

    // 2. Проверка за регистриран корисник
    const usersJson = localStorage.getItem("users");
    const users = usersJson ? JSON.parse(usersJson) : [];

    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (found) {
      onLogin("user");
      alert("Успешна најава како корисник.");
      navigate("/events");
    } else {
      alert("Неточен email или лозинка.");
    }
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Најава</h1>
        <p>
          Администраторот може да уредува и брише настани. Регистриран корисник
          може да ги прегледува настаните по најава.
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
            placeholder="admin@test.com или ваш email"
          />
        </div>

        <div className="form-row">
          <label className="form-label">Лозинка</label>
          <input
            className="form-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="admin123 или ваша лозинка"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Најави се
        </button>
      </form>
    </div>
  );
}
