import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const RoomList = () => {
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [capacity, setCapacity] = useState(""); 
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [bookingStatus, setBookingStatus] = useState(false); // Para mostrar éxito

  useEffect(() => {
    const fetchRooms = async () => {
      setLoading(true);
      try {
        const url = capacity 
          ? `http://localhost:5000/api/rooms?capacity=${capacity}`
          : `http://localhost:5000/api/rooms`;
        const response = await fetch(url);
        const data = await response.json();
        setRooms(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, [capacity]);

  const handleBooking = () => {
    // Aquí podrías enviar un fetch a /api/bookings en el futuro
    setBookingStatus(true);
    setTimeout(() => {
      setBookingStatus(false);
      setSelectedRoom(null);
    }, 3000);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      
      {/* LISTADO DE HABITACIONES */}
      <div className="w-full lg:w-1/2 space-y-6">
        <div className="p-4 bg-card border rounded-xl shadow-sm">
          <label className="block text-sm font-bold mb-2">Filtrar por Personas:</label>
          <input 
            type="number"
            className="w-full p-2 border rounded bg-background"
            placeholder="Ej: 2"
            onChange={(e) => setCapacity(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          {loading ? (
            <Skeleton className="h-32 w-full rounded-xl" />
          ) : (
            rooms.map((room: any) => (
              <Card 
                key={room._id} 
                className={`cursor-pointer transition-all hover:shadow-md ${selectedRoom?._id === room._id ? 'border-primary ring-1 ring-primary' : ''}`}
                onClick={() => { setSelectedRoom(room); setBookingStatus(false); }}
              >
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <CardTitle className="text-lg">{room.title}</CardTitle>
                    <p className="text-primary font-bold">${room.price} / noche</p>
                  </div>
                  <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-sm font-medium">
                    Ver Detalles
                  </button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* PANEL DE RESERVA (DETALLE) */}
      <div className="w-full lg:w-1/2 sticky top-4">
        {selectedRoom ? (
          <div className="p-6 bg-card border rounded-2xl shadow-xl">
            {bookingStatus ? (
              <div className="py-20 text-center animate-bounce">
                <span className="text-5xl">✅</span>
                <h3 className="text-2xl font-bold mt-4">¡Reserva Exitosa!</h3>
                <p className="text-muted-foreground">Te esperamos en Sierra Verde.</p>
              </div>
            ) : (
              <>
                <img 
                  src={selectedRoom.images?.[0] || "https://images.unsplash.com/photo-1566665797739-1674de7a421a"} 
                  className="w-full h-48 object-cover rounded-xl mb-4"
                />
                <h2 className="text-2xl font-bold mb-2">{selectedRoom.title}</h2>
                <div className="flex gap-2 mb-4">
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">Precio: ${selectedRoom.price}</span>
                  <span className="text-xs bg-secondary px-2 py-1 rounded">Capacidad: {selectedRoom.capacity}</span>
                </div>

                <div className="prose prose-sm dark:prose-invert mb-6 border-t pt-4">
                  <p className="font-semibold text-xs uppercase text-muted-foreground mb-2">Descripción del Editor:</p>
                  <div dangerouslySetInnerHTML={{ __html: selectedRoom.description }} />
                </div>

                {/* BOTÓN DE ACCIÓN REAL */}
                <button 
                  onClick={handleBooking}
                  className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform shadow-lg"
                >
                  Confirmar Reserva Ahora
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-muted-foreground p-8 text-center bg-muted/20">
            <span className="text-4xl mb-2">🏨</span>
            <p>Selecciona una habitación para habilitar la opción de reserva.</p>
          </div>
        )}
      </div>
    </div>
  );
};