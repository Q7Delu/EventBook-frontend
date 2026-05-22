import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import PageTitle from "../components/PageTitle";

function HomePage() {
  const navigate = useNavigate();

  const [usersCount, setUsersCount] = useState<number>(0);
  const [eventsCount, setEventsCount] = useState<number>(0);
  const [bookingsCount, setBookingsCount] = useState<number>(0);
  const [categoriesCount, setCategoriesCount] = useState<number>(0);

  // carica il conteggio di ogni entità
  useEffect(() => {
    axios.get(import.meta.env.VITE_BASEURL + "/users").then((r) => setUsersCount(r.data.length));
    axios.get(import.meta.env.VITE_BASEURL + "/events").then((r) => setEventsCount(r.data.length));
    axios.get(import.meta.env.VITE_BASEURL + "/bookings").then((r) => setBookingsCount(r.data.length));
    axios.get(import.meta.env.VITE_BASEURL + "/categories").then((r) => setCategoriesCount(r.data.length));
  }, []);

  // configurazione card dashboard
  const cards = [
    { label: "Utenti",        count: usersCount,      path: "/users",      bg: "linear-gradient(135deg, #667eea, #764ba2)", icon: "👤" },
    { label: "Eventi",        count: eventsCount,      path: "/events",     bg: "linear-gradient(135deg, #43e97b, #38f9d7)", icon: "🎟️" },
    { label: "Prenotazioni",  count: bookingsCount,    path: "/bookings",   bg: "linear-gradient(135deg, #fa709a, #fee140)", icon: "📋" },
    { label: "Categorie",     count: categoriesCount,  path: "/categories", bg: "linear-gradient(135deg, #4facfe, #00f2fe)", icon: "🏷️" },
  ];

  return (
    <>
      <PageTitle title="Dashboard" subtitle="Benvenuto in EventBook" />

      <div className="row g-4 mb-4">
        {cards.map((card) => (
          <div className="col-md-3" key={card.label}>
            <div
              className="card dashboard-card text-white"
              style={{ background: card.bg }}
              onClick={() => navigate(card.path)}
            >
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div style={{ fontSize: "2.5rem", fontWeight: 700 }}>{card.count}</div>
                  <div style={{ fontSize: "1rem", opacity: 0.9 }}>{card.label}</div>
                </div>
                <div style={{ fontSize: "2.5rem", opacity: 0.8 }}>{card.icon}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default HomePage;