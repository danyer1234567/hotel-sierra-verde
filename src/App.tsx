import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

// Importación de componentes
import { RoomList } from "./components/RoomList";
import { ModeToggle } from "./components/ModeToggle";
import { ThemeProvider } from "./components/theme-provider";

// --- COMPONENTE DEL PANEL DE ADMIN ---
const AdminPanel = () => {
  const [description, setDescription] = useState('');
  const [title, setTitle] = useState('');

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const roomData = { 
      title, 
      description, 
      price: 150, 
      capacity: 2,
      images: ["https://images.unsplash.com/photo-1566665797739-1674de7a421a"]
    };
    
    try {
      const response = await fetch('http://localhost:5000/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(roomData),
      });

      if (response.ok) {
        alert("¡Habitación guardada con éxito! 🎉");
        window.location.href = "/habitaciones";
      }
    } catch (error) {
      alert("Error al conectar con el servidor");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-card rounded-xl border shadow">
      <h2 className="text-2xl font-bold mb-4 text-foreground">Panel Administrativo</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="text" 
          placeholder="Título de la habitación" 
          className="w-full p-2 border rounded bg-background text-foreground"
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        
        <div className="text-black overflow-hidden rounded-md border bg-white"> 
          <CKEditor
            editor={ ClassicEditor as any }
            data="<p>Escribe aquí los detalles...</p>"
            onChange={ (_event, editor) => {
                const data = editor.getData();
                setDescription(data);
            } }
          />
        </div>

        <button type="submit" className="w-full bg-primary text-primary-foreground p-3 rounded-lg font-bold hover:opacity-90 transition-all">
          Publicar Habitación
        </button>
      </form>
    </div>
  );
};

// --- COMPONENTE PRINCIPAL ---
function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <div className="min-h-screen bg-background text-foreground flex flex-col">
          
          {/* NAVBAR */}
          <nav className="border-b p-4 flex justify-between items-center bg-card shadow-sm z-50">
            <div className="flex gap-6 items-center">
              <h1 className="font-bold text-xl text-primary tracking-tighter uppercase">Sierra Verde</h1>
              <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">Inicio</Link>
              <Link to="/habitaciones" className="text-sm font-medium hover:text-primary transition-colors">Habitaciones</Link>
              <Link to="/admin" className="text-sm font-semibold hover:text-primary transition-colors">Admin</Link>
            </div>
            <ModeToggle />
          </nav>

          <main className="flex-grow">
            <Routes>
              {/* HOME CON IMAGEN "BIEN CALIDAD" */}
              <Route path="/" element={
                <div className="relative h-[92vh] w-full flex items-center justify-center overflow-hidden">
                  {/* IMAGEN DE FONDO (HERO) */}
                  <img 
                    src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
                    alt="Background Sierra Verde" 
                    className="absolute inset-0 w-full h-full object-cover scale-105 animate-pulse-slow"
                  />
                  
                  {/* OVERLAY OSCURO PARA LEGIBILIDAD */}
                  <div className="absolute inset-0 bg-black/50 bg-gradient-to-b from-transparent via-black/20 to-black/80" />

                  {/* CONTENIDO CENTRAL */}
                  <div className="relative text-center px-4 space-y-6">
                    <div className="space-y-2">
                      <p className="text-primary font-bold tracking-[0.3em] uppercase text-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
                        Bienvenido al paraíso
                      </p>
                      <h2 className="text-6xl md:text-8xl font-black text-white drop-shadow-2xl animate-in fade-in zoom-in duration-1000">
                        Sierra Verde
                      </h2>
                      <div className="h-1 w-24 bg-primary mx-auto rounded-full" />
                    </div>
                    
                    <p className="text-lg md:text-xl text-gray-200 max-w-xl mx-auto font-light leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000">
                      Descubre el equilibrio perfecto entre el lujo moderno y la paz de la montaña. Tu refugio ideal te espera.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
                      <Link 
                        to="/habitaciones" 
                        className="bg-primary text-primary-foreground px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-[0_0_20px_rgba(var(--primary),0.4)]"
                      >
                        Explorar Habitaciones
                      </Link>
                      <Link 
                        to="/admin" 
                        className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
                      >
                        Gestionar Hotel
                      </Link>
                    </div>
                  </div>

                  {/* INDICADOR DE SCROLL */}
                  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white">Scroll</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
                  </div>
                </div>
              } />

              <Route path="/habitaciones" element={
                <div className="container mx-auto py-12 px-4">
                  <RoomList />
                </div>
              } />

              <Route path="/admin" element={
                <div className="container mx-auto py-12 px-4">
                  <AdminPanel />
                </div>
              } />
            </Routes>
          </main>

          {/* FOOTER SENCILLO */}
          <footer className="p-8 text-center text-xs text-muted-foreground border-t bg-card">
            &copy; 2026 Sierra Verde Luxury Hotel. Todos los derechos reservados.
          </footer>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;