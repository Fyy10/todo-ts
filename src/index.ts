import inquirer from 'inquirer';
import chalk from 'chalk';
import TodoList from './todo';

const todo = new TodoList();

const mainMenu = async () => {
    const { action } = await inquirer.prompt({
        name: 'action',
        type: 'list',
        message: 'What would you like to do?',
        choices: [
            'Add Task',
            'List Tasks',
            'Complete Task',
            'Delete Task',
            'Clear Screen',
            'Exit'
        ]
    });

    switch (action) {
        case 'Add Task':
            await addTask();
            break;
        case 'List Tasks':
            listTasks();
            break;
        case 'Complete Task':
            await completeTask();
            break;
        case 'Delete Task':
            await deleteTask();
            break;
        case 'Clear Screen':
            console.clear();
            await mainMenu();
            break;
        case 'Exit':
            console.log(chalk.green('Goodbye!'));
            return;
    }
}

const addTask = async () => {
    const { title } = await inquirer.prompt({
        name: 'title',
        type: 'input',
        message: 'Enter task title:'
    });

    const task = todo.addTask(title);
    console.log(chalk.green(`Task added: ${task.title} (ID: ${task.id})`));
    console.log();
    await mainMenu();
}

const listTasks = () => {
    const tasks = todo.listTasks();
    if (tasks.length === 0) {
        console.log(chalk.yellow('No tasks available.'));
    } else {
        console.log(chalk.blue('Current Tasks:'));
        tasks.forEach(task => {
            console.log(`${task.id}. ${task.title} [${task.completed ? '✓' : '✗'}]`);
        });
    }
    console.log();
    mainMenu();
}

const completeTask = async () => {
    const tasks = todo.listTasks().filter(t => !t.completed);

    if (tasks.length === 0) {
        console.log(chalk.yellow('No incomplete tasks available.'));
        console.log();
        return mainMenu();
    }

    const { id } = await inquirer.prompt({
        name: 'id',
        type: 'list',
        message: 'Select task to complete:',
        choices: [
            ...tasks.map(task => ({ name: `${task.id}. ${task.title}`, value: task.id })),
            { name: 'Back to Main Menu', value: 0 }
        ]
    });

    if (id > 0) {
        todo.completeTask(id);
        console.log(chalk.green(`Task ${id} marked as completed.`));
    }
    console.log();
    await mainMenu();
}

const deleteTask = async () => {
    const tasks = todo.listTasks();

    if (tasks.length === 0) {
        console.log(chalk.yellow('No tasks available to delete.'));
        console.log();
        return mainMenu();
    }

    const { id } = await inquirer.prompt({
        name: 'id',
        type: 'list',
        message: 'Select task to delete:',
        choices: [
            ...tasks.map(task => ({ name: `${task.id}. ${task.title}`, value: task.id })),
            { name: 'Back to Main Menu', value: 0 }
        ]
    });

    if (id > 0) {
        todo.deleteTask(id);
        console.log(chalk.green(`Task ${id} deleted.`));
    }
    console.log();
    await mainMenu();
}

console.clear();
console.log(chalk.cyan('Welcome to the Todo List App!'));
mainMenu().catch(err => {
    console.error(chalk.red('An error occurred:'), err);
});
