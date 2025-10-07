import { createContext, useState, useContext, useEffect, type ReactNode} from 'react';

export interface Task {
    id: number;
    text: string;
    isDone: boolean;
    isFavorite: boolean;
}

interface TaskContextType {
    tasks: Task[];
    notification: string;
    addTask: (text: string) => void;
    toggleDone: (id: number) => void;
    toggleFavorite: (id: number) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: ReactNode }) => {
    const [tasks, setTasks] = useState<Task[]>([]);

    const [notification, setNotification] = useState('');

    useEffect(() => {
        console.log('Notification changed:', notification); 
        if (notification) {
            const timer = setTimeout(() => {
                setNotification('');
            }, 3000); // A notificação some após 3 segundos 
            return () => clearTimeout(timer);
        }
    }, [notification]);

    // Funções para manipular as tarefas
    //Criando uma nova tarefa:
    const addTask = (text: string) => {
        const newTask: Task = {
            id: Date.now(),
            text,
            isDone: false,
            isFavorite: false,
        };
        setTasks(prevTasks => [...prevTasks, newTask]);
    };

    //Marcando a tarefa como concluida:
    const toggleDone = (id: number) => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === id ? { ...task, isDone: !task.isDone } : task
            )
        );
    };

    //Favoritando a tarefa e mandadi a notificação:
    const toggleFavorite = (id: number) => {
        let taskText = '';
        
        setTasks(prevTasks =>
            prevTasks.map(task => {
                if (task.id === id) {
                    if (!task.isFavorite) {
                        taskText = task.text;
                        // Bônus importante: Definindo a notificação quando uma tarefa é marcada como favorita
                        setNotification(`Tarefa "${taskText}" foi adicionada aos favoritos!`);
                    }
                    return { ...task, isFavorite: !task.isFavorite };
                }
                return task;
            })
        );
    };

    return (
        <TaskContext.Provider value={{ tasks, notification, addTask, toggleDone, toggleFavorite }}>
            {children}
        </TaskContext.Provider>
    );
};

//  Hook customizado para facilitar o uso do contexto
// Utilizando este hook evita que tenha que escrever 'useContext(TaskContext)' em todo lugar.
export const useTasks = () => {
    const context = useContext(TaskContext);
    if (context === undefined) {
        throw new Error('useTasks deve ser usado dentro de um TaskProvider');
    }
    return context;
};