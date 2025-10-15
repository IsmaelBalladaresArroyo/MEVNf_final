# 🩺 Sistema de Gestión de Citas — MEVNf_final

> Aplicación full-stack para gestionar citas médicas con detección de solapamientos, desarrollada con el stack **MEVN (MongoDB, Express, Vue, Node.js)**.

---

## 🖼️ Portada del proyecto
> _(Coloca aquí una imagen general del proyecto o interfaz principal)_

![Portada](./fotos/Captura%20de%20pantalla%202025-10-15%20124856.png)

---

## Descripción general

Este proyecto permite **crear, listar, editar y eliminar citas médicas**, verificando automáticamente si existen **conflictos de horario** con otros pacientes atendidos por el mismo doctor en la misma fecha y franja horaria.

Además, incluye una interfaz intuitiva construida en **Vue 3 + Tailwind CSS**, conectada a un backend con **Express.js** y una base de datos **MongoDB**.

---

## 📦 Tecnologías principales

- **Backend:** Node.js + Express.js  
- **Base de datos:** MongoDB (Mongoose ODM)  
- **Frontend:** Vue 3 + Vite + Tailwind CSS  
- **Utilidades:** dotenv, cors, morgan  
- **Control de versiones:** Git + GitHub  

---

## 📁 Estructura del proyecto

```
MEVNf_final/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   └── Appointment.js
│   │   ├── routes/
│   │   │   └── appointments.js
│   │   ├── controllers/
│   │   │   └── appointmentsController.js
│   │   ├── middleware/
│   │   └── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppointmentList.vue
│   │   │   ├── AppointmentForm.vue
│   │   │   └── ConflictAlert.vue
│   │   ├── views/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 🧠 Modelo de datos (Appointment)

```js
{
  _id: ObjectId,
  patientName: String,        // Nombre del paciente
  doctorName: String,         // Nombre del doctor
  date: Date,                 // Fecha de la cita
  startTime: String,          // Hora inicio ("HH:mm")
  endTime: String,            // Hora fin ("HH:mm")
  reason: String,             // Motivo de la cita
  status: String,             // "scheduled" | "completed" | "cancelled"
  createdAt: Date,
  updatedAt: Date
}
```

---

## ⚙️ Requisitos previos

- Node.js (v16 o superior)
- MongoDB (local o Atlas)
- npm o pnpm
- Git

---

## 🚀 Instalación y ejecución

### 🔹 Backend

```bash
cd backend
npm install
npm run dev
```

Variables de entorno recomendadas:
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/pruebavue
```

### 🔹 Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🔌 Endpoints principales (API REST)

### 📍 Obtener todas las citas  
`GET /api/appointments`

- Permite filtrar por:
  - `date=YYYY-MM-DD`
  - `doctorName`
  - `status=scheduled|completed|cancelled`

Ejemplo:
```
GET /api/appointments?doctorName=Dra.%20López&status=scheduled
```

---

### 📍 Obtener una cita por ID  
`GET /api/appointments/:id`

---

### 📍 Crear una nueva cita  
`POST /api/appointments`

```json
{
  "patientName": "Juan Pérez",
  "doctorName": "Dra. López",
  "date": "2025-10-20",
  "startTime": "10:00",
  "endTime": "10:30",
  "reason": "Chequeo general",
  "status": "scheduled"
}
```

**Validaciones:**
- `endTime` debe ser mayor que `startTime`.
- El doctor no puede tener otra cita en el mismo horario.
- La fecha no puede ser anterior a la actual.

Si hay conflicto:
```
409 Conflict
{
  "message": "Conflicto de horario",
  "conflicts": [ ...citas que se solapan... ]
}
```

---

### 📍 Actualizar cita existente  
`PUT /api/appointments/:id`

Mismas validaciones que al crear, pero excluye la cita actual de la verificación de solapamientos.

---

### 📍 Eliminar cita  
`DELETE /api/appointments/:id`

---

### 📍 Verificar conflictos directamente  
`GET /api/appointments/conflicts/check`

Query params:
```
doctorName
date
startTime
endTime
excludeId (opcional)
```

Devuelve las citas que se cruzan en horario.

---

## 🧩 Lógica de solapamiento

Una cita se **solapa** si:

```
newStart < existingEnd && newEnd > existingStart
```

Las citas que terminan exactamente cuando otra empieza **no se consideran conflicto**.

---

## 🧱 Componentes del frontend

| Componente | Descripción |
|-------------|-------------|
| **AppointmentList.vue** | Lista de citas, con filtros (fecha, doctor, estado) y acciones de editar/eliminar. |
| **AppointmentForm.vue** | Formulario para crear/editar citas, con validaciones. |
| **ConflictAlert.vue** | Muestra mensaje y citas en conflicto si hay solapamiento. |

---

## 🛡️ Seguridad y buenas prácticas

- Usa **dotenv** para ocultar credenciales sensibles.  
- Habilita **CORS** si el frontend está en otro puerto.  
- Aplica validaciones de esquema con **Mongoose**.  
- Usa **morgan** para registrar peticiones HTTP (modo desarrollo).  
- No subas el archivo `.env` al repositorio.

---

## 🧭 Scripts útiles

**Backend**
```json
"scripts": {
  "dev": "nodemon server.js",
  "start": "node server.js"
}
```

**Frontend**
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```


## 🧾 Licencia y autor

Proyecto realizado el 15/10/2025, PRUEBA TECNICA.  
Desarrollado por **Ismael Balladares Arroyo**.
