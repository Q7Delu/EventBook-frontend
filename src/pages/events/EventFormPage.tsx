import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Event } from "../../types/Event";
import type { Category } from "../../types/Category";
import PageTitle from "../../components/PageTitle";

function EventFormPage() {
  // se c'è id nell'url siamo in modifica, altrimenti in creazione
  const { id } = useParams();
  const navigate = useNavigate();

  // stato dei campi del form
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");
  const [numSeats, setNumSeats] = useState<number>(0);
  const [notes, setNotes] = useState("");

  // tutte le categorie disponibili e quelle selezionate
  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>([]);

  // carica tutte le categorie per i checkbox
  useEffect(() => {
    const url = import.meta.env.VITE_BASEURL + "/categories";
    axios.get<Category[]>(url).then((response) => {
      setAllCategories(response.data);
    });
  }, []);

  // se siamo in modifica, precompila i campi con i dati esistenti
  useEffect(() => {
    if (!id) return;
    const url = import.meta.env.VITE_BASEURL + "/events/" + id;
    axios.get<Event>(url).then((response) => {
      const e = response.data;
      setTitle(e.title);
      setDescription(e.description);
      setDate(e.date);
      setPlace(e.place);
      setNumSeats(e.num_seats);
      setNotes(e.notes);
      // preseleziona le categorie già associate all'evento
      setSelectedCategoryIds(e.categories.map((c) => c.id));
    });
  }, [id]);

  // gestisce la selezione/deselezione di una categoria
  const toggleCategory = (catId: number) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(catId)
        ? prev.filter((c) => c !== catId)
        : [...prev, catId]
    );
  };

  // POST se nuovo evento, PUT se modifica
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const body = {
      title,
      description,
      date,
      place,
      num_seats: numSeats,
      notes,
      // manda solo gli id delle categorie selezionate
      categories: selectedCategoryIds.map((catId) => ({ id: catId })),
    };

    const url = import.meta.env.VITE_BASEURL + "/events" + (id ? "/" + id : "");
    const request = id ? axios.put(url, body) : axios.post(url, body);

    request.then(() => navigate("/events"));
  };

  return (
    <>
      <PageTitle
        title={id ? "Modifica Evento" : "Nuovo Evento"}
        subtitle={id ? "Modifica i dati dell'evento" : "Crea un nuovo evento"}
      />

      <form onSubmit={handleSubmit} style={{ maxWidth: "600px" }}>

        <div className="mb-3">
          <label className="form-label">Titolo</label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Descrizione</label>
          <textarea
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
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
          <label className="form-label">Luogo</label>
          <input
            type="text"
            className="form-control"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Numero posti</label>
          <input
            type="number"
            className="form-control"
            value={numSeats}
            onChange={(e) => setNumSeats(Number(e.target.value))}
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

        {/* checkbox per selezionare le categorie */}
        <div className="mb-3">
          <label className="form-label">Categorie</label>
          <div className="d-flex flex-wrap gap-2">
            {allCategories.map((cat) => (
              <div key={cat.id} className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id={"cat-" + cat.id}
                  checked={selectedCategoryIds.includes(cat.id)}
                  onChange={() => toggleCategory(cat.id)}
                />
                <label className="form-check-label" htmlFor={"cat-" + cat.id}>
                  {cat.name}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            {id ? "Salva modifiche" : "Crea evento"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/events")}
          >
            Annulla
          </button>
        </div>

      </form>
    </>
  );
}

export default EventFormPage;