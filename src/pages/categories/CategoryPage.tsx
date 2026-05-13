import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { Category } from "../../types/Category";
import PageTitle from "../../components/PageTitle";
import ConfirmDialog from "../../components/ConfirmDialog";

function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [openConfirm, setOpenConfirm] = useState<Category | null>(null);

  const navigate = useNavigate();

  const fetchCategories = () => {
    const url = import.meta.env.VITE_BASEURL + "/categories";
    axios.get(url).then((response) => {
      setCategories(response.data);
    });
  };

  const deleteCategory = (category: Category) => {
    const url = import.meta.env.VITE_BASEURL + "/categories/" + category.id;
    axios.delete(url).then(() => {
      fetchCategories();
      setOpenConfirm(null);
    });
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <>
      <PageTitle title="Categorie" subtitle="Lista di tutte le categorie" />

      <button
        className="btn btn-primary mb-3"
        onClick={() => navigate("/categories/new")}
      >
        Nuova Categoria
      </button>

      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Descrizione</th>
            <th>Note</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category, index) => (
            <tr key={category.id}>
              <td>{index + 1}</td>
              <td>{category.name}</td>
              <td>{category.description}</td>
              <td>{category.notes}</td>
              <td className="d-flex gap-2">
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => navigate("/categories/" + category.id + "/edit")}
                >
                  Modifica
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => setOpenConfirm(category)}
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
          message={`Sei sicuro di voler eliminare la categoria "${openConfirm.name}"?`}
          onConfirm={() => deleteCategory(openConfirm)}
          onCancel={() => setOpenConfirm(null)}
        />
      )}
    </>
  );
}

export default CategoriesPage;