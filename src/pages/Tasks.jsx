import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";

function Tasks() {
  const { tasks } = useContext(TaskContext);   

  return (
    <section>
      <h1>Mis Tareas</h1>
      <TaskForm />
      <div>
        {tasks.length === 0 ? (
          <p>No hay tareas todavía.</p>
        ) : (
          tasks.map(task => <TaskItem key={task.id} task={task} />)
        )}
      </div>
    </section>
  );
}

export default Tasks;
