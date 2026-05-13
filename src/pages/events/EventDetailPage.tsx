import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Event } from "../../types/Event";
import type { Booking } from "../../types/Booking";
import PageTitle from "../../components/PageTitle";

function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState<Event | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // carica evento e prenotazioni associate
  useEffect(() => {
    if (!id) return;

    const url = import.meta.env.VITE_BASEURL + "/events/" + id;
    axios.get<Event>(url).then((response) => {
      setEvent(response.data);
    });

    const bookingsUrl = import.meta.env.VITE_BASEURL + "/bookings?event_id=" + id;
    axios.get<Booking[]>(bookingsUrl).then((response) => {
      setBookings(response.data);
    });
  }, [id]);

  if (!event) return <div>Caricamento...</div>;

  return (
    <>
      <PageTitle title={event.title} subtitle="Dettaglio evento" />

      {/* dati principali dell'evento */}
      <div className="card mb-4" style={{ maxWidth: "600px" }}>
        <div className="card-body">
          <p><strong>Descrizione:</strong> {event.description}</p>
          <p><strong>Data:</strong> {event.date}</p>
          <p><strong>Luogo:</strong> {event.place}</p>
          <p><strong>Posti totali:</strong> {event.num_seats}</p>
          <p><strong>Note:</strong> {event.notes}</p>
          <p>
            <strong>Categorie:</strong>{" "}
            {event.categories.map((cat) => (
              <span key={cat.id} className="badge bg-secondary me-1">
                {cat.name}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="d-flex gap-2 mb-4">
        <button
          className="btn btn-warning"
          onClick={() => navigate("/events/" + event.id + "/edit")}
        >
          Modifica
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/events")}
        >
          Torna alla lista
        </button>
      </div>

      {/* prenotazioni associate all'evento */}
      <h5>Prenotazioni</h5>
      {bookings.length === 0 ? (
        <p className="text-muted">Nessuna prenotazione trovata.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Utente</th>
              <th>Posti prenotati</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr key={booking.id}>
                <td>{index + 1}</td>
                <td>{booking.userName} {booking.userSurname}</td>
                <td>{booking.numBookedSeats}</td>
                <td>{booking.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

export default EventDetailPage;