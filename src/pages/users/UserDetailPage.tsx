import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { User } from "../../types/User";
import type { Booking } from "../../types/Booking";
import PageTitle from "../../components/PageTitle";

function UserDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // carica utente e prenotazioni associate
  useEffect(() => {
    if (!id) return;

    const url = import.meta.env.VITE_BASEURL + "/users/" + id;
    axios.get<User>(url).then((response) => {
      setUser(response.data);
    });

    const bookingsUrl = import.meta.env.VITE_BASEURL + "/bookings?user_id=" + id;
    axios.get<Booking[]>(bookingsUrl).then((response) => {
      setBookings(response.data);
    });
  }, [id]);

  if (!user) return <div>Caricamento...</div>;

  return (
    <>
      <PageTitle title={user.name + " " + user.surname} subtitle="Dettaglio utente" />

      {/* dati anagrafici */}
      <div className="card mb-4" style={{ maxWidth: "600px" }}>
        <div className="card-body">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Età:</strong> {user.age}</p>
          <p><strong>Note:</strong> {user.notes}</p>
        </div>
      </div>

      <div className="d-flex gap-2 mb-4">
        <button
          className="btn btn-warning"
          onClick={() => navigate("/users/" + user.id + "/edit")}
        >
          Modifica
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/users")}
        >
          Torna alla lista
        </button>
      </div>

      {/* prenotazioni associate all'utente */}
      <h5>Prenotazioni</h5>
      {bookings.length === 0 ? (
        <p className="text-muted">Nessuna prenotazione trovata.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Evento</th>
              <th>Luogo</th>
              <th>Posti prenotati</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr key={booking.id}>
                <td>{index + 1}</td>
                <td>{booking.eventTitle}</td>
                <td>{booking.eventPlace}</td>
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

export default UserDetailPage;