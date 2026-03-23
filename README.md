# 🚀 M8 - Ejercicios con Node.js y Express

Este repositorio contiene la implementación de tres ejercicios prácticos desarrollados con **Node.js y Express**, enfocados en la construcción de APIs, manejo de archivos y autenticación con JWT.

---

## 📁 Estructura del proyecto

```
M8-ejercicios/
│
├── E1-api-tareas/        → API RESTful CRUD con PostgreSQL y Sequelize
├── E2-upload-avatares/  → Subida de archivos con express-fileupload
├── E3-jwt-auth/         → Autenticación con JSON Web Tokens (JWT)
│
└── README.md
```

---

## 🔹 E1 - API de Gestión de Tareas

API RESTful que permite gestionar tareas mediante operaciones CRUD.

### 📌 Endpoints

- `GET /tareas` → Obtener todas las tareas
- `GET /tareas/:id` → Obtener una tarea por ID
- `POST /tareas` → Crear una nueva tarea
- `PUT /tareas/:id` → Actualizar una tarea
- `DELETE /tareas/:id` → Eliminar una tarea

### 🛠 Tecnologías

- Express
- Sequelize
- PostgreSQL
- dotenv

### ⚙️ Puerto

```
http://localhost:3000
```

---

## 🔹 E2 - Upload de Avatares

Servidor para subir imágenes de usuarios utilizando `express-fileupload`.

### 📌 Endpoint

- `POST /upload/avatar/:userId`

### ✅ Validaciones

- Extensiones permitidas:
  - `.png`
  - `.jpg`
  - `.jpeg`
  - `.gif`

### 🛠 Tecnologías

- Express
- express-fileupload
- dotenv

### ⚙️ Puerto

```
http://localhost:3001
```

---

## 🔹 E3 - Autenticación con JWT

Sistema básico de autenticación con registro, login y rutas protegidas.

### 📌 Endpoints

- `POST /registro` → Registro de usuario
- `POST /login` → Inicio de sesión
- `GET /perfil` → Ruta protegida

### 🔐 Seguridad implementada

- Hash de contraseñas con `bcryptjs`
- Tokens JWT con expiración
- Middleware de protección de rutas

### 🛠 Tecnologías

- Express
- bcryptjs
- jsonwebtoken
- dotenv

### ⚙️ Puerto

```
http://localhost:3002
```

---

## ⚙️ Instalación y ejecución

### 🔧 Requisitos previos

Asegúrese de tener instalado:

- Node.js (v18 o superior)
- PostgreSQL (para el ejercicio E1)
- Git (opcional)

---

## ▶️ Ejecución por ejercicio

Cada ejercicio es independiente y debe ejecutarse por separado.

---

### 🔹 E1 - API de Tareas

1. Crear base de datos en PostgreSQL:

```sql
CREATE DATABASE m8_tareas_db;
```

2. Configurar variables de entorno en `E1-api-tareas/.env`:

```env
PORT=3000
DATABASE_URL=postgresql://postgres:TU_PASSWORD@localhost:5432/m8_tareas_db
```

3. Ejecutar:

```bash
cd E1-api-tareas
npm install
npm run dev
```

4. Acceder en navegador o cliente HTTP:

```text
http://localhost:3000
```

---

### 🔹 E2 - Upload de Avatares

1. Ejecutar:

```bash
cd E2-upload-avatares
npm install
npm run dev
```

2. Endpoint disponible:

```text
POST http://localhost:3001/upload/avatar/:userId
```

3. Ejemplo con curl:

```bash
curl -X POST -F "avatar=@imagen.jpg" http://localhost:3001/upload/avatar/1
```

---

### 🔹 E3 - Autenticación JWT

1. Configurar variables de entorno en `E3-jwt-auth/.env`:

```env
PORT=3002
JWT_SECRET=clave_secreta_segura
```

2. Ejecutar:

```bash
cd E3-jwt-auth
npm install
npm run dev
```

---

### 🔐 Pruebas con curl

#### Registro

```bash
curl -X POST http://localhost:3002/registro \
-H "Content-Type: application/json" \
-d "{\"nombre\":\"Usuario\",\"email\":\"test@test.com\",\"password\":\"123456\"}"
```

#### Login

```bash
curl -X POST http://localhost:3002/login \
-H "Content-Type: application/json" \
-d "{\"email\":\"test@test.com\",\"password\":\"123456\"}"
```

#### Ruta protegida

```bash
curl http://localhost:3002/perfil \
-H "Authorization: Bearer TU_TOKEN"
```

---

## ⚠️ Consideraciones

- No se incluyen archivos `.env` por seguridad.
- La carpeta `uploads/` está excluida del repositorio.
- Las pruebas se realizaron mediante `curl`.

---

## 🎯 Objetivo

Aplicar conceptos clave de desarrollo backend:

- Construcción de APIs REST
- Manejo de base de datos
- Subida de archivos
- Autenticación y autorización

---

## 👩‍💻 Autor

Pamela Gutiérrez M
