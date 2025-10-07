import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useTasks } from '../contexts/TaskContext';

export default function HomePage() {
  const { tasks } = useTasks();

  return (
    <div>
      <TaskForm />
      <TaskList tasks={tasks} />
    </div>
  );
}