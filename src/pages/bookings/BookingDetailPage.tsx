import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Booking } from "../../types/Booking";
import PageTitle from "../../components/PageTitle";

function BookingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState<Booking | null>(null);

  // carica i dati della prenotazione
  useEffect(() => {
    if (!id) return;
    const url = import.meta.env.VITE_BASEURL + "/bookings/" + id;
    axios.get<Booking>(url).then((response) => {
      setBooking(response.data);
    });
  }, [id]);

  if (!booking) return <div>Caricamento...</div>;

  return (
    <>
      <PageTitle
        title={"Prenotazione #" + booking.id}
        subtitle="Dettaglio prenotazione"
      />

      {/* dati della prenotazione con campi camelCase */}
      <div className="card mb-4" style={{ maxWidth: "600px" }}>
        <div className="card-body">
          <p><strong>Utente:</strong> {booking.userName} {booking.userSurname}</p>
          <p><strong>Evento:</strong> {booking.eventTitle}</p>
          <p><strong>Luogo:</strong> {booking.eventPlace}</p>
          <p><strong>Posti prenotati:</strong> {booking.numBookedSeats}</p>
          <p><strong>Data:</strong> {booking.date}</p>
          <p><strong>Note:</strong> {booking.notes}</p>
        </div>
      </div>

      <div className="d-flex gap-2">
        <button
          className="btn btn-warning"
          onClick={() => navigate("/bookings/" + booking.id + "/edit")}
        >
          Modifica
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/bookings")}
        >
          Torna alla lista
        </button>
      </div>
    </>
  );
}

export default BookingDetailPage;