import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import type { Event } from "../types/Event";
import type { Booking } from "../types/Booking";

interface Stats {
  users: number;
  events: number;
  categories: number;
  bookings: number;
}

function HomePage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats>({ users: 0, events: 0, categories: 0, bookings: 0 });
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Richieste in parallelo
        const [usersRes, eventsRes, categoriesRes, bookingsRes] = await Promise.all([
          axios.get(import.meta.env.VITE_BASEURL + "/users"),
          axios.get(import.meta.env.VITE_BASEURL + "/events"),
          axios.get(import.meta.env.VITE_BASEURL + "/categories"),
          axios.get(import.meta.env.VITE_BASEURL + "/bookings"),
        ]);

        setStats({
          users: usersRes.data.length,
          events: eventsRes.data.length,
          categories: categoriesRes.data.length,
          bookings: bookingsRes.data.length,
        });

        // Eventi imminenti (ordinati per data, solo futuri)
        const now = new Date().toISOString();
        const futureEvents = eventsRes.data
          .filter((e: Event) => e.date > now)
          .sort((a: Event, b: Event) => new Date(a.date).getTime() - new Date(b.date).getTime())
          .slice(0, 5);
        setUpcomingEvents(futureEvents);

        // Ultime 5 prenotazioni (ordinate per created_at disc)
        const sortedBookings = [...bookingsRes.data]
          .sort((a: Booking, b: Booking) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, 5);
        setRecentBookings(sortedBookings);
      } catch (error) {
        console.error("Errore nel caricamento dei dati:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="text-center mt-5">Caricamento dashboard...</div>;

  return (
    <div>
      <h1 className="mb-4">Dashboard</h1>

      {/* Card statistiche */}
      <div className="row g-4 mb-5">
        <div className="col-md-3">
          <div className="card text-center shadow-sm" style={{ cursor: "pointer" }} onClick={() => navigate("/users")}>
            <div className="card-body">
              <h5 className="card-title">Utenti</h5>
              <p className="display-4">{stats.users}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow-sm" style={{ cursor: "pointer" }} onClick={() => navigate("/events")}>
            <div className="card-body">
              <h5 className="card-title">Eventi</h5>
              <p className="display-4">{stats.events}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow-sm" style={{ cursor: "pointer" }} onClick={() => navigate("/categories")}>
            <div className="card-body">
              <h5 className="card-title">Categorie</h5>
              <p className="display-4">{stats.categories}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow-sm" style={{ cursor: "pointer" }} onClick={() => navigate("/bookings")}>
            <div className="card-body">
              <h5 className="card-title">Prenotazioni</h5>
              <p className="display-4">{stats.bookings}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Eventi imminenti e ultime prenotazioni */}
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">📅 Eventi imminenti</h5>
            </div>
            <div className="card-body">
              {upcomingEvents.length === 0 ? (
                <p className="text-muted">Nessun evento in programma.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {upcomingEvents.map((event) => (
                    <li key={event.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <div>
                        <strong>{event.title}</strong>
                        <br />
                        <small>{new Date(event.date).toLocaleDateString()} - {event.place}</small>
                      </div>
                      <button className="btn btn-sm btn-outline-primary" onClick={() => navigate(`/events/${event.id}`)}>
                        Dettaglio
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">📝 Ultime prenotazioni</h5>
            </div>
            <div className="card-body">
              {recentBookings.length === 0 ? (
                <p className="text-muted">Nessuna prenotazione recente.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {recentBookings.map((booking) => (
                    <li key={booking.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <div>
                        <strong>{booking.userName} {booking.userSurname}</strong> ha prenotato <strong>{booking.numBookedSeats}</strong> posti per <em>{booking.eventTitle}</em>
                        <br />
                        <small>{new Date(booking.date).toLocaleDateString()}</small>
                      </div>
                      <button className="btn btn-sm btn-outline-secondary" onClick={() => navigate(`/bookings/${booking.id}`)}>
                        Dettaglio
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;