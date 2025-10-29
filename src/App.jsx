import { Routes, Route } from "react-router-dom"; // Importamos los componentes necesarios de react-router-dom para manejar rutas
// Importamos el componente de navegación
import Navbar from "./components/Navbar";
// Importamos las páginas de nuestra aplicación
import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
// Importamos el contexto de tareas que creamos para manejar estado global
import { TaskProvider } from "./context/TaskContext";

function App() {
  return (
    <TaskProvider> {/* TaskProvider envuelve toda la aplicación para que todos los componentes puedan acceder al estado de tareas mediante Context API */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TaskProvider>
  );
}

export default App; // Exportamos el componente App para que pueda ser usado en main.jsx