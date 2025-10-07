import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useTasks } from '../contexts/TaskContext';

export default function HomePage() {
    const { tasks } = useTasks();
    return (
        <div>
            <h2>Minhas Tarefas</h2>
            {/* TaskForm e TaskList consomem o estado global via useTasks() */}
            <TaskForm />
            <TaskList/>
        </div>
    );
}