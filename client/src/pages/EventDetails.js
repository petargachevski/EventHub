import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function EventDetails({ isAdmin }) {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/events/${id}`)
      .then(res => res.json())
      .then(data => {
        setEvent(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Грешка при /api/events/" + id, err);
      });
  }, [id]);

  if (loading) return <div className="page"><p>Се вчитува...</p></div>;
  if (!event) return <div className="page"><p>Настанот не постои.</p></div>;

  function handleDelete() {
    const confirmed = window.confirm("Дали си сигурен дека сакаш да го избришеш овој настан?");
    if (!confirmed) return;

    fetch(`/api/events/${event._id}`, {
      method: "DELETE"
    })
      .then(res => res.json())
      .then(() => {
        alert("Настанот е избришан.");
        window.location.href = "/events";
      })
      .catch(err => {
        console.error("Грешка при бришење:", err);
        alert("Грешка при бришење.");
      });
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{event.title}</h1>
        <p>Детален приказ на избраниот настан.</p>
      </div>

      <div className="details-layout">
        <div className="details-meta">
          <strong>Датум:</strong> {event.date}
        </div>
        <div className="details-meta">
          <strong>Локација:</strong> {event.location}
        </div>
        <div className="details-meta">
          <strong>Категорија:</strong> <span className="badge">{event.category}</span>
        </div>
        <div className="details-meta">
          <strong>Опис:</strong><br />
          {event.description || "Нема додаден опис."}
        </div>
      </div>

      <div className="details-actions">
        {isAdmin && (
          <>
            <Link className="btn btn-secondary" to={`/events/${event._id}/edit`}>
              Уреди
            </Link>
            <button className="btn btn-danger" onClick={handleDelete}>
              Избриши
            </button>
          </>
        )}
        <Link className="btn btn-ghost" to="/events">
          Назад кон листата
        </Link>
      </div>
    </div>
  );
}
