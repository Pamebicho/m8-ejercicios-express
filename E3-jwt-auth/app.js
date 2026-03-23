const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const usuarios = require("./data/usuarios");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Servidor JWT funcionando");
});

// Registro
app.post("/registro", async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({
        error: "Todos los campos son obligatorios",
      });
    }

    const usuarioExistente = usuarios.find((u) => u.email === email);

    if (usuarioExistente) {
      return res.status(400).json({
        error: "El usuario ya existe",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const nuevoUsuario = {
      id: usuarios.length + 1,
      nombre,
      email,
      password: passwordHash,
    };

    usuarios.push(nuevoUsuario);

    res.status(201).json({
      mensaje: "Usuario registrado correctamente",
      usuario: {
        id: nuevoUsuario.id,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: "Error al registrar usuario",
    });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email y password son obligatorios",
      });
    }

    const usuario = usuarios.find((u) => u.email === email);

    if (!usuario) {
      return res.status(401).json({
        error: "Credenciales inválidas",
      });
    }

    const passwordValida = await bcrypt.compare(password, usuario.password);

    if (!passwordValida) {
      return res.status(401).json({
        error: "Credenciales inválidas",
      });
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.json({
      mensaje: "Login exitoso",
      token,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error al iniciar sesión",
    });
  }
});

// Ruta protegida
app.get("/perfil", authMiddleware, (req, res) => {
  res.json({
    mensaje: "Acceso autorizado",
    usuario: req.usuario,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor E3 corriendo en http://localhost:${PORT}`);
});
