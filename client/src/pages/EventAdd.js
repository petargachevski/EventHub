import { useState } from "react";

export default function EventAdd({ isAdmin }) {
  const [form, setForm] = useState({
    title: "",
    date: "",
    location: "",
    category: "",
    description: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function isValidDate(dateStr) {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    return regex.test(dateStr);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title || !form.date || !form.location || !form.category) {
      alert("Полињата Наслов, Датум, Локација и Категорија се задолжителни.");
      return;
    }

    if (!isValidDate(form.date)) {
      alert("Датумот мора да биде во формат ГГГГ-ММ-ДД (пример: 2025-06-01).");
      return;
    }

    fetch("/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(() => {
        alert("Настанот е успешно додаден!");
      })
      .catch(err => {
        console.error("Error adding event:", err);
        alert("Грешка при додавање.");
      });
  }

  if (!isAdmin) {
    return (
      <div className="page">
        <div className="page-header">
          <h1>Пристап одбиен</h1>
          <p>Само најавен администратор може да додава нови настани.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Додај нов настан</h1>
        <p>Пополнете ги податоците за новиот настан.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        {/* истите полиња како претходно */}
        <div className="form-row">
          <label className="form-label">Наслов *</label>
          <input
            className="form-input"
            name="title"
            onChange={handleChange}
            placeholder="Пр. Tech Meetup Skopje"
          />
        </div>

        <div className="form-row">
          <label className="form-label">Датум (ГГГГ-ММ-ДД) *</label>
          <input
            className="form-input"
            name="date"
            onChange={handleChange}
            placeholder="2025-06-25"
          />
        </div>

        <div className="form-row">
          <label className="form-label">Локација *</label>
          <input
            className="form-input"
            name="location"
            onChange={handleChange}
            placeholder="Скопје / Онлајн"
          />
        </div>

        <div className="form-row">
          <label className="form-label">Категорија *</label>
          <input
            className="form-input"
            name="category"
            onChange={handleChange}
            placeholder="Технологија, Образование..."
          />
        </div>

        <div className="form-row">
          <label className="form-label">Опис</label>
          <textarea
            className="form-textarea"
            name="description"
            onChange={handleChange}
            placeholder="Краток опис за настанот..."
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary">
          Зачувај
        </button>
      </form>
    </div>
  );
}
