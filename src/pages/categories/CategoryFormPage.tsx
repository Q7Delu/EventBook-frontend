import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Category } from "../../types/Category";
import PageTitle from "../../components/PageTitle";

function CategoryFormPage() {
  // se c'è un id nell'url siamo in modalità modifica, altrimenti creazione
  const { id } = useParams();
  const navigate = useNavigate();

  // stato del form
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState("");

  // se siamo in modifica, carica i dati esistenti e precompila il form
  useEffect(() => {
    if (!id) return;
    const url = import.meta.env.VITE_BASEURL + "/categories/" + id;
    axios.get<Category>(url).then((response) => {
      setName(response.data.name);
      setDescription(response.data.description);
      setNotes(response.data.notes);
    });
  }, [id]);

  // invia il form: POST se nuovo, PUT se modifica
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const body = { name, description, notes };
    const url = import.meta.env.VITE_BASEURL + "/categories" + (id ? "/" + id : "");
    const request = id ? axios.put(url, body) : axios.post(url, body);

    request.then(() => navigate("/categories"));
  };

  return (
    <>
      <PageTitle
        title={id ? "Modifica Categoria" : "Nuova Categoria"}
        subtitle={id ? "Modifica i dati della categoria" : "Crea una nuova categoria"}
      />

      <form onSubmit={handleSubmit} style={{ maxWidth: "600px" }}>

        <div className="mb-3">
          <label className="form-label">Nome</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            {id ? "Salva modifiche" : "Crea categoria"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/categories")}
          >
            Annulla
          </button>
        </div>

      </form>
    </>
  );
}

export default CategoryFormPage;