import { Injectable, NotFoundException } from '@nestjs/common';
import type { Task } from './task.model.js';
import { TaskStatus } from './task.model.js';
import type { CreateTaskDto } from './dto/create-task.dto.js';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  getAllTasks(filterDto?: { status?: string; search?: string }): Task[] {
    if (filterDto) {
      return this.getTasksWithFilter(filterDto);
    }
    return this.tasks;
  }

  getTasksWithFilter(filterDto: { status?: string; search?: string }): Task[] {
    const { status, search } = filterDto;
    let tasks = this.getAllTasks();
    if (status) {
      tasks = tasks.filter((task) => task.status === status);
    }
    if (search) {
      tasks = tasks.filter(
        (task) =>
          task.title.includes(search) || task.description.includes(search),
      );
    }
    return tasks;
  }

  createTask(createTaskDto: CreateTaskDto): Task {
    const id = uuidv4();
    const { title, description } = createTaskDto;
    const task: Task = { id, title, description, status: TaskStatus.OPEN };
    this.tasks.push(task);
    return task;
  }

  getTaskById(id: string): Task | undefined {
    const task = this.tasks.find((task) => task.id === id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  deleteTask(id: string): void {
    const task = this.getTaskById(id);
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }
  updateStatus(id: string, status: TaskStatus): Task | undefined {
    const task = this.getTaskById(id);
    if (task) {
      task.status = status;
    }
    return task;
  }
}
