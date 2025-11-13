import express from "express";
import User from "../models/userModel.js";

const router = express.Router();

// ✅ Ruta para crear un nuevo usuario
router.post("/", async (req, res) => {
  try {
    const { nombre, correo, edad } = req.body;

    const nuevoUsuario = new User({ nombre, correo, edad });
    await nuevoUsuario.save();

    res.status(201).json({ mensaje: "Usuario creado correctamente", usuario: nuevoUsuario });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear usuario", error: error.message });
  }
});

// ✅ Ruta para obtener todos los usuarios
router.get("/", async (req, res) => {
  try {
    const usuarios = await User.find();
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener usuarios", error: error.message });
  }
});

// ✅ Actualizar un usuario por ID
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, correo, edad } = req.body;

    const usuarioActualizado = await User.findByIdAndUpdate(
      id,
      { nombre, correo, edad },
      { new: true } // para que devuelva el usuario actualizado
    );

    if (!usuarioActualizado) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    res.status(200).json({ mensaje: "Usuario actualizado correctamente", usuario: usuarioActualizado });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar usuario", error: error.message });
  }
});
// ✅ Eliminar un usuario por ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const usuarioEliminado = await User.findByIdAndDelete(id);

    if (!usuarioEliminado) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    res.status(200).json({ mensaje: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar usuario", error: error.message });
  }
});


export default router;



