import { type Task } from '../contexts/TaskContext';
import { useTasks } from "../contexts/TaskContext"; 

interface Props {
  task: Task; //Aqui foi feita uma correção da interface props antiga, ela recebe agora o objeto Task
}

export default function TaskItem({task}: Props) {
  const { toggleDone, toggleFavorite } = useTasks(); 

  return (
    <li style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => toggleDone(task.id)}
      />
      <span
        style={{
          marginLeft: 8,
          textDecoration: task.isDone ? "line-through" : "none",
        }}
      >
        {task.text}
      </span>
      <button onClick={() => toggleFavorite(task.id)}>
        {task.isFavorite ? '❤️' : '🖤'}
        </button> 
    </li>
    
  );
}