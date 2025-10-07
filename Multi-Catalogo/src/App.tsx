import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage"; 
import FavoritesPage from "./pages/FavoritesPage"; 
import Header from "./components/Header"; 
import Notification from "./components/Notification"; 
import { useTasks } from './contexts/TaskContext';


// Corrigindo comforme eu expliquei no relatório
export default function App() {
  const { notification } = useTasks();

  return (
    <div style={{ padding: "2rem" }}>
      <h1>ToDo List</h1>
      <Notification message={notification} />
      <main>
        <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/favoritos" element={<FavoritesPage />} />
      </Routes>
      </main>
    </div>
  );
}