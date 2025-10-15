## Crear base de datos
-- use pruebavue
## Crear coleccion
---
db.createCollection("appointments", {
   validator: {
    $jsonSchema: {
       required: ["patientName", "doctorName", "date", "startTime", "endTime", "reason", "status", "createdAt", "updatedAt"],  required: ["patientName", "doctorName", "date", "startTime", "endTime", "reason", "status", "createdAt", "upda
       properties: {
         patientName: { bsonType: "string", description: "Debe ser una cadena" },
         doctorName: { bsonType: "string", description: "Debe ser una cadena" },
         date: { bsonType: "date", description: "Debe ser una fecha" },
         startTime: { bsonType: "string", description: "Formato HH:mm" },
         endTime: { bsonType: "string", description: "Formato HH:mm" },
         reason: { bsonType: "string", description: "Motivo de la cita" },
         status: {
           enum: ["scheduled", "completed", "cancelled"],
           description: "Debe ser uno de los valores permitidos"
         },
         createdAt: { bsonType: "date" },
         updatedAt: { bsonType: "date" }
       }
     }
   }
})
---
## Insertar datos de prueba
--
    db.appointments.insertMany([
  {
    patientName: "María González",
    doctorName: "Dr. Ricardo León",
    date: ISODate("2022-03-01T00:00:00Z"),
    startTime: "10:00",
    endTime: "10:30",
    reason: "Chequeo general",
    status: "scheduled",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    patientName: "Carlos Díaz",
    doctorName: "Dra. Laura López",
    date: ISODate("2022-03-02T00:00:00Z"),
    startTime: "09:30",
    endTime: "10:00",
    reason: "Dolor de cabeza persistente",
    status: "completed",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    patientName: "Lucía Fernández",
    doctorName: "Dr. Jorge Ramírez",
    date: ISODate("2022-03-03T00:00:00Z"),
    startTime: "15:00",
    endTime: "15:45",
    reason: "Revisión de laboratorio",
    status: "cancelled",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    patientName: "Andrés Torres",
    doctorName: "Dra. Patricia Gómez",
    date: ISODate("2022-03-04T00:00:00Z"),
    startTime: "11:15",
    endTime: "11:45",
    reason: "Chequeo anual",
    status: "scheduled",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    patientName: "Sofía Ramírez",
    doctorName: "Dr. Ricardo León",
    date: ISODate("2022-03-05T00:00:00Z"),
    startTime: "13:30",
    endTime: "14:00",
    reason: "Consulta por tos y fiebre",
    status: "completed",
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // 3 pacientes con MISMO doctor/fecha/horario (para probar conflictos)
  {
    patientName: "Daniel Rojas",
    doctorName: "Dr. Ricardo León",
    date: ISODate("2022-03-20T00:00:00Z"),
    startTime: "10:00",
    endTime: "10:30",
    reason: "Control de rutina",
    status: "scheduled",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    patientName: "Elena Martínez",
    doctorName: "Dr. Ricardo León",
    date: ISODate("2022-03-20T00:00:00Z"),
    startTime: "10:00",
    endTime: "10:30",
    reason: "Chequeo preoperatorio",
    status: "scheduled",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    patientName: "Santiago Navarro",
    doctorName: "Dr. Ricardo León",
    date: ISODate("2022-03-20T00:00:00Z"),
    startTime: "10:00",
    endTime: "10:30",
    reason: "Dolor en la rodilla",
    status: "scheduled",
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // Más ejemplos variados
  {
    patientName: "Pedro Morales",
    doctorName: "Dra. Verónica Soto",
    date: ISODate("2022-03-06T00:00:00Z"),
    startTime: "08:30",
    endTime: "09:00",
    reason: "Control de presión arterial",
    status: "completed",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    patientName: "Ana Rodríguez",
    doctorName: "Dr. Esteban Pérez",
    date: ISODate("2022-03-07T00:00:00Z"),
    startTime: "16:00",
    endTime: "16:30",
    reason: "Consulta por alergias",
    status: "scheduled",
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

--