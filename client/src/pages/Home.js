import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">
      {/* HERO */}
      <div className="page-header">
        <h1>Сите настани на едно место.</h1>
        <p>
          EventHub страна за концерти, meetups, работилници,
          турнири и сите други настани во твојата околина.
        </p>
      </div>

      {/* CALL TO ACTION */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <Link to="/events" className="btn btn-primary">
          🗓 Прегледај ги сите настани
        </Link>
        <Link to="/login" className="btn btn-secondary">
          🔑 Најави се (админ или корисник)
        </Link>
      </div>

      {/* GRID КАРТИЧКИ */}
      <div className="home-grid">
        <div className="card">
          <h3>Секој настан на едно место</h3>
          <p>
            Наместо изгубени линкови по чатовите, EventHub ги собира сите настани во една
            чиста листа. Можеш да пребаруваш по наслов, да филтрираш по категорија
            и да ги означиш омилените со една ѕвезда ⭐.
          </p>
        </div>

        <div className="card">
          <h3>Гостин, корисник, администратор</h3>
          <p>
            Гостин може да разгледува настани, регистриран корисник има личен профил,
            а администраторот креира, уредува и брише настани.
          </p>
        </div>

        <div className="card">
          <h3>Од идеја до календар</h3>
          <p>
            Организираш tech meetup, спортски настан или online курс? Додади го во EventHub,
            постави датум, локација и краток опис – и сите корисници ќе можат да го
            најдат, зачуваат како омилен и да планираат навреме.
          </p>
        </div>

      </div>
    </div>
  );
}
