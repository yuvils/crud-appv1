import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({ nombre: "", correo: "", edad: "" });
  const [editando, setEditando] = useState(null); // id del usuario que se está editando

  // ✅ Cargar usuarios al inicio
  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const obtenerUsuarios = async () => {
    const res = await axios.get("http://localhost:5000/api/users");
    setUsuarios(res.data);
  };

  // ✅ Crear o actualizar usuario
  const manejarSubmit = async (e) => {
    e.preventDefault();

    if (editando) {
      // actualizar
      await axios.put(`http://localhost:5000/api/users/${editando}`, form);
      setEditando(null);
    } else {
      // crear
      await axios.post("http://localhost:5000/api/users", form);
    }

    setForm({ nombre: "", correo: "", edad: "" });
    obtenerUsuarios();
  };

  // ✅ Eliminar usuario
  const eliminarUsuario = async (id) => {
    await axios.delete(`http://localhost:5000/api/users/${id}`);
    obtenerUsuarios();
  };

  // ✅ Rellenar el formulario con datos del usuario a editar
  const editarUsuario = (usuario) => {
    setForm({
      nombre: usuario.nombre,
      correo: usuario.correo,
      edad: usuario.edad,
    });
    setEditando(usuario._id);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
      <h1>CREAR USUARIOS</h1>

      <form onSubmit={manejarSubmit} style={{ marginBottom: "20px" }}>
        <input
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
        <input
          placeholder="Correo"
          value={form.correo}
          onChange={(e) => setForm({ ...form, correo: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Edad"
          value={form.edad}
          onChange={(e) => setForm({ ...form, edad: e.target.value })}
          required
        />
        <button type="submit">
          {editando ? "Actualizar Usuario" : "Agregar Usuario"}
        </button>
        {editando && (
          <button
            type="button"
            onClick={() => {
              setEditando(null);
              setForm({ nombre: "", correo: "", edad: "" });
            }}
          >
            Cancelar
          </button>
        )}
      </form>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Edad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u._id}>
              <td>{u.nombre}</td>
              <td>{u.correo}</td>
              <td>{u.edad}</td>
              <td>
                <button onClick={() => editarUsuario(u)}>✏️ Editar</button>
                <button onClick={() => eliminarUsuario(u._id)}>🗑 Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;


