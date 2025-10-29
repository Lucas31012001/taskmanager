import { createContext, useState } from "react"; // Importamos createContext para crear un contexto y useState para manejar el estado dentro del proveedor

export const TaskContext = createContext(); // Creamos el contexto de tareas

export function TaskProvider({ children }) { // Recibe 'children', que son los componentes que estarán envueltos dentro del proveedor
  const [tasks, setTasks] = useState([]);   // Estado que guarda todas las tareas

  // Función para añadir una nueva tarea
  const addTask = (text) => {
    const newTask = { id: Date.now(), text, done: false };
    setTasks([...tasks, newTask]);
  };

  // Función para marcar/desmarcar una tarea como completada
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  // Función para eliminar una tarea
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Retornamos el proveedor con el estado y funciones disponibles
  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
}
