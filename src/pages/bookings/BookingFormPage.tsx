import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Booking } from "../../types/Booking";
import type { User } from "../../types/User";
import type { Event } from "../../types/Event";
import PageTitle from "../../components/PageTitle";

function BookingFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // stato dei campi del form
  const [numBookedSeats, setNumBookedSeats] = useState<number>(1);
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [userId, setUserId] = useState<number>(0);
  const [eventId, setEventId] = useState<number>(0);

  // liste per popolare le select
  const [users, setUsers] = useState<User[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  // carica utenti ed eventi per le select
  useEffect(() => {
    const usersUrl = import.meta.env.VITE_BASEURL + "/users";
    axios.get<User[]>(usersUrl).then((response) => {
      setUsers(response.data);
    });

    const eventsUrl = import.meta.env.VITE_BASEURL + "/events";
    axios.get<Event[]>(eventsUrl).then((response) => {
      setEvents(response.data);
    });
  }, []);

  // se siamo in modifica, precompila i campi con i dati esistenti
  useEffect(() => {
    if (!id) return;
    const url = import.meta.env.VITE_BASEURL + "/bookings/" + id;
    axios.get<Booking>(url).then((response) => {
      const b = response.data;
      setNumBookedSeats(b.numBookedSeats);
      setDate(b.date);
      setNotes(b.notes);
      setUserId(b.userId);
      setEventId(b.eventId);
    });
  }, [id]);

  // POST se nuova prenotazione, PUT se modifica
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const body = {
      numBookedSeats,
      date,
      notes,
      userId,
      eventId,
    };

    const url = import.meta.env.VITE_BASEURL + "/bookings" + (id ? "/" + id : "");
    const request = id ? axios.put(url, body) : axios.post(url, body);

    request.then(() => navigate("/bookings"));
  };

  return (
    <>
      <PageTitle
        title={id ? "Modifica Prenotazione" : "Nuova Prenotazione"}
        subtitle={id ? "Modifica i dati della prenotazione" : "Crea una nuova prenotazione"}
      />

      <form onSubmit={handleSubmit} style={{ maxWidth: "600px" }}>

        {/* select utente */}
        <div className="mb-3">
          <label className="form-label">Utente</label>
          <select
            className="form-select"
            value={userId}
            onChange={(e) => setUserId(Number(e.target.value))}
            required
          >
            <option value={0}>Seleziona un utente</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} {user.surname}
              </option>
            ))}
          </select>
        </div>

        {/* select evento */}
        <div className="mb-3">
          <label className="form-label">Evento</label>
          <select
            className="form-select"
            value={eventId}
            onChange={(e) => setEventId(Number(e.target.value))}
            required
          >
            <option value={0}>Seleziona un evento</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.title}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Posti prenotati</label>
          <input
            type="number"
            className="form-control"
            value={numBookedSeats}
            min={1}
            onChange={(e) => setNumBookedSeats(Number(e.target.value))}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Data</label>
          <input
            type="datetime-local"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Note</label>
          <textarea
            className="form-control"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
          />
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            {id ? "Salva modifiche" : "Crea prenotazione"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/bookings")}
          >
            Annulla
          </button>
        </div>

      </form>
    </>
  );
}

export default BookingFormPage;