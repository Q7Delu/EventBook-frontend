import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { Booking } from "../../types/Booking";
import PageTitle from "../../components/PageTitle";
import ConfirmDialog from "../../components/ConfirmDialog";

function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [openConfirm, setOpenConfirm] = useState<Booking | null>(null);

  const navigate = useNavigate();

  // carica tutte le prenotazioni dal backend
  const fetchBookings = () => {
    const url = import.meta.env.VITE_BASEURL + "/bookings";
    axios.get(url).then((response) => {
      setBookings(response.data);
    });
  };

  // elimina prenotazione e ricarica la lista
  const deleteBooking = (booking: Booking) => {
    const url = import.meta.env.VITE_BASEURL + "/bookings/" + booking.id;
    axios.delete(url).then(() => {
      fetchBookings();
      setOpenConfirm(null);
    });
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <>
      <PageTitle title="Prenotazioni" subtitle="Lista di tutte le prenotazioni" />

      <button
        className="btn btn-primary mb-3"
        onClick={() => navigate("/bookings/new")}
      >
        Nuova Prenotazione
      </button>

      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Utente</th>
            <th>Evento</th>
            <th>Luogo</th>
            <th>Posti prenotati</th>
            <th>Data</th>
            <th>Note</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking, index) => (
            <tr key={booking.id}>
              <td>{index + 1}</td>
              {/* mostra nome utente invece dell'id */}
              <td>{booking.userName} {booking.userSurname}</td>
              {/* mostra titolo evento invece dell'id */}
              <td>{booking.eventTitle}</td>
              <td>{booking.eventPlace}</td>
              <td>{booking.numBookedSeats}</td>
              <td>{booking.date}</td>
              <td>{booking.notes}</td>
              <td className="d-flex gap-2">
                <button
                  className="btn btn-info btn-sm"
                  onClick={() => navigate("/bookings/" + booking.id)}
                >
                  Dettaglio
                </button>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => navigate("/bookings/" + booking.id + "/edit")}
                >
                  Modifica
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => setOpenConfirm(booking)}
                >
                  Elimina
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {openConfirm && (
        <ConfirmDialog
          message={`Sei sicuro di voler eliminare la prenotazione di "${openConfirm.userName} ${openConfirm.userSurname}" per "${openConfirm.eventTitle}"?`}
          onConfirm={() => deleteBooking(openConfirm)}
          onCancel={() => setOpenConfirm(null)}
        />
      )}
    </>
  );
}

export default BookingsPage;