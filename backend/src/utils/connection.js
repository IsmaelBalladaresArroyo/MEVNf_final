// db.js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // URL de conexión (local por defecto)
    const uri = "mongodb://localhost:27017/pruebavue";

    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("Conectado correctamente a MongoDB");
  } catch (error) {
    console.error("Error al conectar con MongoDB:", error.message);
    process.exit(1); // Detiene la app si hay error
  }
};

export default connectDB;
