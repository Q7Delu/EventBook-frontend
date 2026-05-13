import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { Event } from "../../types/Event";
import PageTitle from "../../components/PageTitle";
import ConfirmDialog from "../../components/ConfirmDialog";

function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [openConfirm, setOpenConfirm] = useState<Event | null>(null);

  const navigate = useNavigate();

  // carica tutti gli eventi dal backend
  const fetchEvents = () => {
    const url = import.meta.env.VITE_BASEURL + "/events";
    axios.get(url).then((response) => {
      setEvents(response.data);
    });
  };

  // elimina evento e ricarica la lista
  const deleteEvent = (event: Event) => {
    const url = import.meta.env.VITE_BASEURL + "/events/" + event.id;
    axios.delete(url).then(() => {
      fetchEvents();
      setOpenConfirm(null);
    });
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <>
      <PageTitle title="Eventi" subtitle="Lista di tutti gli eventi" />

      <button
        className="btn btn-primary mb-3"
        onClick={() => navigate("/events/new")}
      >
        Nuovo Evento
      </button>

      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Titolo</th>
            <th>Data</th>
            <th>Luogo</th>
            <th>Posti</th>
            <th>Categorie</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event, index) => (
            <tr key={event.id}>
              <td>{index + 1}</td>
              <td>{event.title}</td>
              <td>{event.date}</td>
              <td>{event.place}</td>
              <td>{event.num_seats}</td>
              {/* mostra i nomi delle categorie come badge */}
              <td>
                {event.categories.map((cat) => (
                  <span key={cat.id} className="badge bg-secondary me-1">
                    {cat.name}
                  </span>
                ))}
              </td>
              <td className="d-flex gap-2">
                <button
                  className="btn btn-info btn-sm"
                  onClick={() => navigate("/events/" + event.id)}
                >
                  Dettaglio
                </button>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => navigate("/events/" + event.id + "/edit")}
                >
                  Modifica
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => setOpenConfirm(event)}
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
          message={`Sei sicuro di voler eliminare l'evento "${openConfirm.title}"?`}
          onConfirm={() => deleteEvent(openConfirm)}
          onCancel={() => setOpenConfirm(null)}
        />
      )}
    </>
  );
}

export default EventsPage;