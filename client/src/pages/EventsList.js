import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

 
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem("favorites");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    fetch("/api/events")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
      })
      .catch((err) => console.error("Грешка при /api/events:", err));
  }, []);

  
  const categories = Array.from(
    new Set(events.map((e) => e.category).filter(Boolean))
  );

  // toggle на омилен настан
  function toggleFavorite(id) {
    let updated;
    if (favorites.includes(id)) {
      updated = favorites.filter((f) => f !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  }

  // филтрирање според search + категорија + омилени
  const filteredEvents = events.filter((event) => {
    const matchTitle = event.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      categoryFilter === "all"
        ? true
        : categoryFilter === "favorites"
        ? favorites.includes(event._id)
        : event.category === categoryFilter;

    return matchTitle && matchCategory;
  });

  return (
    <div className="page">
      <div className="page-header">
        <h1>Настани</h1>
        <p>Преглед, пребарување, филтрирање и омилени настани.</p>
      </div>

      {/* Филтри – search + категорија + омилени */}
      <div
        className="filters-row"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "10px",
        }}
      >
        {/* Search */}
        <input
          className="form-input"
          style={{ flex: "1 1 220px" }}
          type="text"
          placeholder="Пребарувај по наслов..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Category filter */}
        <select
          className="form-input"
          style={{ flex: "0 0 200px" }}
          value={categoryFilter === "favorites" ? "favorites" : categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">Сите категории</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat || "Без категорија"}
            </option>
          ))}
          {}
        </select>
      </div>

      {}
      <div className="form-row" style={{ marginBottom: "20px" }}>
        <label style={{ fontSize: "14px" }}>
          <input
            type="checkbox"
            checked={categoryFilter === "favorites"}
            onChange={() =>
              setCategoryFilter(
                categoryFilter === "favorites" ? "all" : "favorites"
              )
            }
            style={{ marginRight: "6px" }}
          />
          Прикажи само омилени настани
        </label>
      </div>

      {}
      <div className="events-grid">
        {filteredEvents.length === 0 ? (
          <p>
            Нема настани за даденото пребарување или филтер.
            {search && (
              <>
                {" "}
                (Бараше: <strong>{search}</strong>)
              </>
            )}
          </p>
        ) : (
          filteredEvents.map((event) => (
            <div key={event._id} className="event-card">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h3 className="event-card-title">{event.title}</h3>

                {/* ⭐ копче за омилен */}
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => toggleFavorite(event._id)}
                  style={{ fontSize: "20px", padding: "0 4px" }}
                  title={
                    favorites.includes(event._id)
                      ? "Отстрани од омилени"
                      : "Додади во омилени"
                  }
                >
                  {favorites.includes(event._id) ? "⭐" : "☆"}
                </button>
              </div>

              <div className="event-card-meta">
                {event.date} · {event.location}
              </div>
              <div className="event-card-meta">
                <span className="badge">
                  {event.category || "Без категорија"}
                </span>
              </div>

              <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                <Link className="btn btn-secondary" to={`/events/${event._id}`}>
                  Детали
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
