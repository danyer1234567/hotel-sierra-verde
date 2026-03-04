import { useState } from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

export const AdminPanel = () => {
  const [description, setDescription] = useState('');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(100); // Estado para el precio
  const [capacity, setCapacity] = useState(2); // Estado para la capacidad

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    // Este es el objeto que espera tu servidor de Node.js
    const roomData = { 
      title, 
      description, 
      price: Number(price), 
      capacity: Number(capacity),
      // Agregamos una imagen por defecto para que no se vea vacío
      images: ["https://images.unsplash.com/photo-1566665797739-1674de7a421a"] 
    };

    try {
      const response = await fetch('http://localhost:5000/api/rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(roomData),
      });

      if (response.ok) {
        alert("¡Habitación guardada con éxito en MongoDB! 🎉");
        // Opcional: Limpiar el formulario o redirigir
        window.location.href = "/habitaciones";
      } else {
        const errorData = await response.json();
        alert("Error al guardar: " + errorData.message);
      }
    } catch (error) {
      console.error("Error conectando al servidor:", error);
      alert("No se pudo conectar con el servidor. ¿Está encendido el Backend?");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-card rounded-xl border shadow">
      <h2 className="text-2xl font-bold mb-4 text-foreground">Configuración de Nueva Habitación</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            type="text" 
            placeholder="Título (ej: Suite de Lujo)" 
            className="p-2 border rounded bg-background text-foreground"
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <div className="flex gap-2">
            <input 
              type="number" 
              placeholder="Precio" 
              className="w-1/2 p-2 border rounded bg-background text-foreground"
              onChange={(e) => setPrice(Number(e.target.value))}
              required
            />
            <input 
              type="number" 
              placeholder="Capacidad" 
              className="w-1/2 p-2 border rounded bg-background text-foreground"
              onChange={(e) => setCapacity(Number(e.target.value))}
              required
            />
          </div>
        </div>
        
        <div className="text-black rounded-md overflow-hidden border"> 
          <CKEditor
            editor={ ClassicEditor as any }
            data="<p>Escribe la descripción detallada aquí...</p>"
            onChange={ (_event, editor) => {
                const data = editor.getData();
                setDescription(data);
            } }
          />
        </div>

        <button type="submit" className="w-full bg-primary text-primary-foreground p-3 rounded-lg font-bold hover:opacity-90 transition-all">
          Publicar en el Catálogo
        </button>
      </form>
    </div>
  );
};