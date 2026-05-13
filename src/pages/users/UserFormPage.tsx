import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { User } from "../../types/User";
import PageTitle from "../../components/PageTitle";

function UserFormPage() {
  // se c'è id nell'url siamo in modifica, altrimenti in creazione
  const { id } = useParams();
  const navigate = useNavigate();

  // stato dei campi del form
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [age, setAge] = useState<number>(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notes, setNotes] = useState("");

  // se siamo in modifica, precompila i campi con i dati esistenti
  useEffect(() => {
    if (!id) return;
    const url = import.meta.env.VITE_BASEURL + "/users/" + id;
    axios.get<User>(url).then((response) => {
      setName(response.data.name);
      setSurname(response.data.surname);
      setAge(response.data.age);
      setEmail(response.data.email);
      setPassword(response.data.password);
      setNotes(response.data.notes);
    });
  }, [id]);

  // POST se nuovo utente, PUT se modifica
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const body = { name, surname, age, email, password, notes };
    const url = import.meta.env.VITE_BASEURL + "/users" + (id ? "/" + id : "");
    const request = id ? axios.put(url, body) : axios.post(url, body);

    request.then(() => navigate("/users"));
  };

  return (
    <>
      <PageTitle
        title={id ? "Modifica Utente" : "Nuovo Utente"}
        subtitle={id ? "Modifica i dati dell'utente" : "Crea un nuovo utente"}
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
          <label className="form-label">Cognome</label>
          <input
            type="text"
            className="form-control"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Età</label>
          <input
            type="number"
            className="form-control"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
            {id ? "Salva modifiche" : "Crea utente"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/users")}
          >
            Annulla
          </button>
        </div>

      </form>
    </>
  );
}

export default UserFormPage;