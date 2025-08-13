type Task = {
    id: number;
    title: string;
    completed: boolean;
}

class TodoList {
    private tasks: Task[];
    private nextId: number;

    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    addTask(title: string): Task {
        const newTask: Task = {
            id: this.nextId++,
            title,
            completed: false
        };
        this.tasks.push(newTask);
        return newTask;
    }

    listTasks(): Task[] {
        return this.tasks;
    }

    completeTask(id: number): Task | undefined {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.completed = true;
            return task;
        }
        return undefined;
    }

    deleteTask(id: number): void {
        this.tasks = this.tasks.filter(task => task.id !== id);
    }
}

export default TodoList;
