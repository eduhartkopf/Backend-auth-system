# 🔐 Backend Auth System - Node.js

Sistema completo de autenticación y autorización desarrollado con **Node.js**, **Express**, **MongoDB Atlas**, **Passport**, **JWT** y **Sessions**.

---

## Features

- Registro de usuarios con hash de contraseña (bcrypt)
- Login local con Passport
- Autenticación con JWT (cookie httpOnly)
- Login con OAuth (GitHub)
- Sistema de sesiones con MongoDB (connect-mongo)
- Rutas protegidas (auth + roles)
- Middleware de autorización (admin)
- Logout seguro (destrucción de sesión + limpieza de cookie)

---

## Arquitectura

```
src/
├── config/
├── models/
├── routes/
├── controllers/
├── middlewares/
├── strategies/
└── app.js
```

---

## Flujo de autenticación

```
Cliente → Login → Passport → JWT → Cookie → Middleware → Ruta protegida
```

---

## Seguridad

- Contraseñas hasheadas con bcrypt
- Tokens JWT con expiración (1h)
- Cookies httpOnly (protección XSS)
- SameSite configurado (mitigación CSRF)
- Uso de variables de entorno (.env)
- Arquitectura híbrida: JWT + Sessions

---

## Instalación

### 1. Clonar repositorio

```bash
git clone https://github.com/eduhartkopf/authentication-api.git
cd <authentication-api>
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copiar el archivo `.env.example` y renombrarlo a `.env`

```bash
cp .env.example .env
```

Completar con tus credenciales:

```env
PORT=8080
JWT_SECRET=your_jwt_secret

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/db_name

SESSION_SECRET=your_session_secret
```

---

### 4. Ejecutar servidor

```bash
npm start
```

Modo desarrollo:

```bash
npm run dev
```

---

## 🧪 Endpoints

| Método | Endpoint              | Descripción         |
| ------ | --------------------- | ------------------- |
| POST   | /api/v1/auth/register | Registro de usuario |
| POST   | /api/v1/auth/login    | Login local         |
| GET    | /api/v1/auth/github   | Login con GitHub    |
| GET    | /api/v1/users/profile | Ruta protegida      |
| GET    | /api/v1/users/admin   | Ruta solo admin     |
| POST   | /api/v1/auth/logout   | Logout              |

---

## Evidencia

Las pruebas fueron realizadas con Thunder Client, incluyendo:

- Registro exitoso
- Login con JWT
- Acceso a rutas protegidas
- Control de roles (401 / 403)
- Logout

---

## Decisiones técnicas

El proyecto implementa un enfoque híbrido:

- **JWT** → autenticación stateless (ideal para APIs)
- **Sessions** → manejo de estado en servidor

Esto permite comparar ambos enfoques y entender sus ventajas y limitaciones.

---

## Documentación

El proyecto incluye documentación completa en formato PDF utilizada para la entrega académica.

---

## 🛠️ Tecnologías

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- Passport
- JWT (jsonwebtoken)
- express-session
- connect-mongo
- bcrypt

---

## Autor

Desarrollado por Jorge Hartkopf
