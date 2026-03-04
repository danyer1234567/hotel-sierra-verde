const mongoose = require('mongoose');

const RoomSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true }, // Aquí irá el contenido de CKEditor
  amenities: [String],
  images: [String], // Array de rutas de imágenes
  price: { type: Number, required: true },
  capacity: { type: Number, required: true }, // Para el buscador por personas
  reviews: [{
    user: String,
    comment: String,
    rating: Number,
    date: { type: Date, default: Date.now }
  }],
  ratingAverage: { type: Number, default: 0 }
});

module.exports = mongoose.model('Room', RoomSchema);