const express = require("express");
const fileUpload = require("express-fileupload");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

// middleware
app.use(fileUpload());

// ruta base
app.get("/", (req, res) => {
  res.send("Servidor de upload funcionando");
});

// carpeta uploads
const uploadDir = path.join(__dirname, "uploads", "avatars");

// crear carpeta si no existe
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// endpoint
app.post("/upload/avatar/:userId", (req, res) => {
  try {
    if (!req.files || !req.files.avatar) {
      return res.status(400).json({
        error: "No se envió ningún archivo",
      });
    }

    const avatar = req.files.avatar;
    const { userId } = req.params;

    const extension = avatar.name.split(".").pop().toLowerCase();
    const permitidas = ["png", "jpg", "jpeg", "gif"];

    if (!permitidas.includes(extension)) {
      return res.status(400).json({
        error: "Extensión no permitida",
      });
    }

    const ruta = path.join(uploadDir, `${userId}.${extension}`);

    avatar.mv(ruta, (err) => {
      if (err) {
        return res.status(500).json({
          error: "Error al guardar archivo",
        });
      }

      res.json({
        mensaje: "Avatar subido correctamente",
        archivo: `${userId}.${extension}`,
      });
    });
  } catch (error) {
    res.status(500).json({
      error: "Error interno",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor E2 corriendo en http://localhost:${PORT}`);
});
