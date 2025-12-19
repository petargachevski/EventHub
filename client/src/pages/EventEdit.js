import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function EventEdit({ isAdmin }) {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/events/${id}`)
      .then(res => res.json())
      .then(data => {
        setForm(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Грешка при /api/events/" + id, err);
      });
  }, [id]);

  if (!isAdmin) {
    return (
      <div className="page">
        <div className="page-header">
          <h1>Пристап одбиен</h1>
          <p>Само најавен администратор може да уредува настани.</p>
        </div>
      </div>
    );
  }

  if (loading) return <div className="page"><p>Се вчитува...</p></div>;
  if (!form) return <div className="page"><p>Настанот не постои.</p></div>;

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

    fetch(`/api/events/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(() => {
        alert("Настанот е ажуриран!");
      })
      .catch(err => {
        console.error("Грешка при ажурирање:", err);
        alert("Грешка при ажурирање.");
      });
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Уредување на настан</h1>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        {}
        <div className="form-row">
          <label className="form-label">Наслов *</label>
          <input
            className="form-input"
            name="title"
            value={form.title || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <label className="form-label">Датум *</label>
          <input
            className="form-input"
            name="date"
            value={form.date || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <label className="form-label">Локација *</label>
          <input
            className="form-input"
            name="location"
            value={form.location || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <label className="form-label">Категорија *</label>
          <input
            className="form-input"
            name="category"
            value={form.category || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <label className="form-label">Опис</label>
          <textarea
            className="form-textarea"
            name="description"
            value={form.description || ""}
            onChange={handleChange}
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary">
          Зачувај промени
        </button>
      </form>
    </div>
  );
}
