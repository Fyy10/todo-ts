import fs from 'fs';
import path from 'path';

type Task = {
    id: number;
    title: string;
    completed: boolean;
}

const todoFilePath = path.join(__dirname, 'todo_data.json');

class TodoList {
    private tasks: Task[] = [];
    private nextId: number = 1;

    constructor() {
        this.loadTasks();
    }

    private loadTasks() {
        try {
            if (fs.existsSync(todoFilePath)) {
                const data = fs.readFileSync(todoFilePath, 'utf-8');
                this.tasks = JSON.parse(data);
                this.nextId = this.tasks.length > 0 ? Math.max(...this.tasks.map(task => task.id)) + 1 : 1;
            }
        } catch (err) {
            console.error('Error loading tasks:', err);
        }
    }

    private saveTasks() {
        try {
            fs.writeFileSync(todoFilePath, JSON.stringify(this.tasks, null, 2));
        } catch (err) {
            console.error('Error saving tasks:', err);
        }
    }

    addTask(title: string): Task {
        const newTask: Task = {
            id: this.nextId++,
            title,
            completed: false
        };
        this.tasks.push(newTask);
        this.saveTasks();
        return newTask;
    }

    listTasks(): Task[] {
        return this.tasks;
    }

    completeTask(id: number): Task | undefined {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.completed = true;
            this.saveTasks();
            return task;
        }
        return undefined;
    }

    deleteTask(id: number): void {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
    }
}

export default TodoList;
