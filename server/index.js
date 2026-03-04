const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// 1. CONFIGURACIÓN
dotenv.config();
const app = express();

// 2. MIDDLEWARES
app.use(cors()); 
app.use(express.json()); 
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 3. MODELO DE DATOS (Definición de Habitación)
const roomSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  capacity: { type: Number, required: true },
  images: [String],
  createdAt: { type: Date, default: Date.now }
});

const Room = mongoose.model('Room', roomSchema);

// 4. CONEXIÓN A DATABASE Y RUTAS
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Conectado a MongoDB");

    // --- RUTA: OBTENER TODAS LAS HABITACIONES (GET) ---
    app.get('/api/rooms', async (req, res) => {
      try {
        const rooms = await Room.find().sort({ createdAt: -1 });
        res.json(rooms);
      } catch (error) {
        res.status(500).json({ message: "Error al obtener habitaciones", error });
      }
    });

    // --- RUTA: CREAR NUEVA HABITACIÓN (POST) ---
    app.post('/api/rooms', async (req, res) => {
      try {
        console.log("Datos recibidos:", req.body);
        const newRoom = new Room(req.body);
        await newRoom.save();
        res.status(201).json(newRoom);
      } catch (error) {
        console.error("Error al guardar:", error);
        res.status(400).json({ message: "Error al guardar la habitación", error });
      }
    });

    // 5. INICIAR EL SERVIDOR
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error("❌ Error de conexión:", err));