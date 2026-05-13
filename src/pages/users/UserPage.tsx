import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { User } from "../../types/User";
import PageTitle from "../../components/PageTitle";
import ConfirmDialog from "../../components/ConfirmDialog";

function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [openConfirm, setOpenConfirm] = useState<User | null>(null);

  const navigate = useNavigate();

  // carica tutti gli utenti dal backend
  const fetchUsers = () => {
    const url = import.meta.env.VITE_BASEURL + "/users";
    axios.get(url).then((response) => {
      setUsers(response.data);
    });
  };

  // elimina utente e ricarica la lista
  const deleteUser = (user: User) => {
    const url = import.meta.env.VITE_BASEURL + "/users/" + user.id;
    axios.delete(url).then(() => {
      fetchUsers();
      setOpenConfirm(null);
    });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <PageTitle title="Utenti" subtitle="Lista di tutti gli utenti" />

      <button
        className="btn btn-primary mb-3"
        onClick={() => navigate("/users/new")}
      >
        Nuovo Utente
      </button>

      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Cognome</th>
            <th>Email</th>
            <th>Età</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user.id}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.surname}</td>
              <td>{user.email}</td>
              <td>{user.age}</td>
              <td className="d-flex gap-2">
                {/* vai al dettaglio utente */}
                <button
                  className="btn btn-info btn-sm"
                  onClick={() => navigate("/users/" + user.id)}
                >
                  Dettaglio
                </button>
                {/* vai al form di modifica */}
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => navigate("/users/" + user.id + "/edit")}
                >
                  Modifica
                </button>
                {/* apre il confirm dialog */}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => setOpenConfirm(user)}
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
          message={`Sei sicuro di voler eliminare "${openConfirm.name} ${openConfirm.surname}"?`}
          onConfirm={() => deleteUser(openConfirm)}
          onCancel={() => setOpenConfirm(null)}
        />
      )}
    </>
  );
}

export default UsersPage;