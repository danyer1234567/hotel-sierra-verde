import React, { useState } from 'react';

// Definimos qué datos tiene cada habitación para que TypeScript esté feliz
interface Room {
  id: number;
  name: string;
  price: string;
  img: string;
}

export default function RoomsSection() {
  // 1. Estado inicial con datos para que la pantalla no salga vacía
  const [rooms, setRooms] = useState<Room[]>([
    { id: 1, name: "Suite Real", price: "$200 / noche", img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800" },
    { id: 2, name: "Habitación Colonial", price: "$100 / noche", img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800" }
  ]);

  // --- FUNCIONES CRUD ---

  const agregar = () => {
    const nueva: Room = { 
      id: Date.now(), 
      name: "Nueva Habitación VIP", 
      price: "$150 / noche", 
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800" 
    };
    setRooms([...rooms, nueva]);
  };

  const eliminar = (id: number) => {
    if (window.confirm("¿Estás seguro de eliminar esta habitación?")) {
      setRooms(rooms.filter(r => r.id !== id));
    }
  };

  const editar = (id: number) => {
    const nuevoNombre = window.prompt("Introduce el nuevo nombre de la habitación:");
    if (nuevoNombre) {
      setRooms(rooms.map(r => r.id === id ? { ...r, name: nuevoNombre } : r));
    }
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        <h1 style={{ textAlign: 'center', color: '#1e293b', marginBottom: '30px' }}>Gestión de Habitaciones</h1>
        
        {/* BOTÓN AGREGAR */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <button 
            onClick={agregar} 
            style={{ 
              backgroundColor: '#10b981', color: 'white', padding: '12px 24px', 
              border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px'
            }}
          >
            + AGREGAR HABITACIÓN
          </button>
        </div>

        {/* GRILLA DE HABITACIONES */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '25px' 
        }}>
          {rooms.map(room => (
            <div key={room.id} style={{ 
              backgroundColor: 'white', borderRadius: '15px', overflow: 'hidden', 
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' 
            }}>
              <img src={room.img} alt={room.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              
              <div style={{ padding: '20px' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#0f172a' }}>{room.name}</h3>
                <p style={{ color: '#3b82f6', fontWeight: 'bold', fontSize: '18px', marginBottom: '20px' }}>{room.price}</p>
                
                {/* BOTONES DE ACCIÓN */}
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={() => editar(room.id)}
                    style={{ flex: 1, padding: '10px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    EDITAR
                  </button>
                  <button 
                    onClick={() => eliminar(room.id)}
                    style={{ flex: 1, padding: '10px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    ELIMINAR
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}