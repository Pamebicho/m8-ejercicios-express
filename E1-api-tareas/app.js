const express = require("express");
require("dotenv").config();

const sequelize = require("./config/db");
const Tarea = require("./models/Tarea");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Probar conexión y sincronizar modelo
sequelize
  .authenticate()
  .then(() => console.log("Base de datos conectada"))
  .then(() => sequelize.sync())
  .then(() => console.log("Modelos sincronizados"))
  .catch((error) => console.error("Error de conexión:", error));

// GET /tareas
app.get("/tareas", async (req, res) => {
  try {
    const tareas = await Tarea.findAll();
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener tareas" });
  }
});

// GET /tareas/:id
app.get("/tareas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const tarea = await Tarea.findByPk(id);

    if (!tarea) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    res.json(tarea);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener la tarea" });
  }
});

// POST /tareas
app.post("/tareas", async (req, res) => {
  try {
    const nuevaTarea = await Tarea.create(req.body);
    res.status(201).json(nuevaTarea);
  } catch (error) {
    res.status(500).json({ error: "Error al crear la tarea" });
  }
});

// PUT /tareas/:id
app.put("/tareas/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [filasActualizadas] = await Tarea.update(req.body, {
      where: { id },
    });

    if (filasActualizadas === 0) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    const tareaActualizada = await Tarea.findByPk(id);
    res.status(200).json(tareaActualizada);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar la tarea" });
  }
});

// DELETE /tareas/:id
app.delete("/tareas/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const filasEliminadas = await Tarea.destroy({
      where: { id },
    });

    if (filasEliminadas === 0) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar la tarea" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor E1 corriendo en http://localhost:${PORT}`);
});
