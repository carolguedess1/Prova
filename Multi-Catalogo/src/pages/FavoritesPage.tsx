import TaskList from '../components/TaskList'; 
import { useTasks } from '../contexts/TaskContext';

export default function FavoritesPage() {
  // Consome a lista COMPLETA de tarefas do Contexts
  const { tasks } = useTasks();
  
  // filtro que exibe apenas tarefas onde isFavorite é true
  const favoriteTasks = tasks.filter(task => task.isFavorite);

  return (
    <div>
      <h2>Tarefas Favoritas ({favoriteTasks.length})</h2>
      {favoriteTasks.length === 0 ? (
        <p>Você ainda não tem tarefas favoritas.</p>
      ) : (
        // Passa a lista filtrada para o TaskList renderizar
        <TaskList tasks={favoriteTasks} /> 
      )}
    </div>
  );
}