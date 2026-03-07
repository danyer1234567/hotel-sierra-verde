import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// --- INTERFAZ PARA TYPESCRIPT ---
interface Room {
  id: number;
  name: string;
  price: string;
  img: string;
  disponible: boolean; // Añadimos estado de disponibilidad
}

// --- COMPONENTE DE GESTIÓN DE HABITACIONES ---
const RoomsSection = () => {
  const [rooms, setRooms] = useState<Room[]>([
    { 
      id: 1, 
      name: "Suite Andina", 
      price: "$150 / noche", 
      img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800",
      disponible: true
    },
    { 
      id: 2, 
      name: "Habitación Colonial", 
      price: "$100 / noche", 
      img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800",
      disponible: true
    }
  ]);

  // --- FUNCIONES ---

  const reservarHabitacion = (name: string) => {
    alert(`¡Reserva confirmada! 🎉\nHas reservado la ${name}.\nNos vemos pronto en Sierra Verde.`);
  };

  const agregarHabitacion = () => {
    const nueva: Room = { 
      id: Date.now(), 
      name: "Nueva Habitación VIP", 
      price: "$180 / noche", 
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800",
      disponible: true
    };
    setRooms([...rooms, nueva]);
  };

  const eliminarHabitacion = (id: number) => {
    if (window.confirm("¿Deseas eliminar esta habitación?")) {
      setRooms(rooms.filter(r => r.id !== id));
    }
  };

  const editarHabitacion = (id: number) => {
    const nuevoNombre = window.prompt("Nuevo nombre de la habitación:");
    if (nuevoNombre) {
      setRooms(rooms.map(r => r.id === id ? { ...r, name: nuevoNombre } : r));
    }
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#f4f7f6', minHeight: '80vh' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#2d3436' }}>Explora Nuestras Habitaciones</h2>
        
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <button 
            onClick={agregarHabitacion}
            style={{ backgroundColor: '#27ae60', color: 'white', padding: '12px 25px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            + AGREGAR (MODO ADMIN)
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
          {rooms.map(room => (
            <div key={room.id} style={{ backgroundColor: 'white', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', position: 'relative' }}>
              <img src={room.img} alt={room.name} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
              
              <div style={{ padding: '20px' }}>
                <h3 style={{ margin: '0 0 5px 0', fontSize: '1.5rem' }}>{room.name}</h3>
                <p style={{ color: '#27ae60', fontWeight: 'bold', fontSize: '1.3rem', marginBottom: '15px' }}>{room.price}</p>
                
                {/* BOTÓN DE RESERVA (PRINCIPAL) */}
                <button 
                  onClick={() => reservarHabitacion(room.name)}
                  style={{ 
                    width: '100%', backgroundColor: '#2d3436', color: 'white', padding: '12px', 
                    border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', 
                    fontSize: '1rem', marginBottom: '15px', transition: '0.3s' 
                  }}
                >
                  RESERVAR AHORA
                </button>

                <hr style={{ border: '0', borderTop: '1px solid #eee', marginBottom: '15px' }} />
                
                {/* BOTONES DE ADMINISTRACIÓN (SECUNDARIOS) */}
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => editarHabitacion(room.id)} style={{ flex: 1, padding: '8px', backgroundColor: '#ecf0f1', color: '#7f8c8d', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '0.8rem' }}>EDITAR</button>
                  <button onClick={() => eliminarHabitacion(room.id)} style={{ flex: 1, padding: '8px', backgroundColor: '#fab1a0', color: '#d63031', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '0.8rem' }}>ELIMINAR</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- COMPONENTE PRINCIPAL APP ---
function App() {
  return (
    <Router>
      <div style={{ fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
        <nav style={{ backgroundColor: '#2d3436', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white' }}>
          <h1 style={{ margin: 0, fontSize: '1.5rem', letterSpacing: '1px' }}>SIERRA VERDE</h1>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Inicio</Link>
            <Link to="/habitaciones" style={{ color: 'white', textDecoration: 'none', borderBottom: '2px solid #27ae60', paddingBottom: '3px' }}>Habitaciones</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={
            <div style={{ textAlign: 'center', padding: '120px 20px', background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b) center/cover', color: 'white', minHeight: '70vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h2 style={{ fontSize: '4rem', fontWeight: '900', marginBottom: '10px' }}>Sierra Verde</h2>
              <p style={{ fontSize: '1.5rem', fontWeight: '300' }}>Exclusividad y naturaleza en un solo lugar.</p>
              <Link to="/habitaciones" style={{ backgroundColor: '#27ae60', color: 'white', padding: '18px 40px', textDecoration: 'none', borderRadius: '50px', alignSelf: 'center', marginTop: '30px', fontWeight: 'bold', fontSize: '1.2rem', boxShadow: '0 4px 15px rgba(39, 174, 96, 0.4)' }}>Ver Disponibilidad</Link>
            </div>
          } />
          <Route path="/habitaciones" element={<RoomsSection />} />
        </Routes>

        <footer style={{ textAlign: 'center', padding: '30px', backgroundColor: '#2d3436', color: '#636e72', fontSize: '0.9rem' }}>
          &copy; 2026 Sierra Verde Luxury Hotel. Todos los derechos reservados.
        </footer>
      </div>
    </Router>
  );
}

export default App;