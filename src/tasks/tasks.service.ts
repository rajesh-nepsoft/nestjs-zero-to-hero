import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskStatus } from './task.model.enum.js';
import type { CreateTaskDto } from './dto/create-task.dto.js';
import { Task } from './task.entity.js';
import { TaskRepository } from './task.repository.js';

@Injectable()
export class TasksService {
  constructor(private readonly taskRepository: TaskRepository) {}
  //   getAllTasks(filterDto?: { status?: string; search?: string }): Task[] {
  //     if (filterDto) {
  //       return this.getTasksWithFilter(filterDto);
  //     }
  //     return this.tasks;
  //   }

  //   getTasksWithFilter(filterDto: { status?: string; search?: string }): Task[] {
  //     const { status, search } = filterDto;
  //     let tasks = this.getAllTasks();
  //     if (status) {
  //       tasks = tasks.filter((task) => task.status === status);
  //     }
  //     if (search) {
  //       tasks = tasks.filter(
  //         (task) =>
  //           task.title.includes(search) || task.description.includes(search),
  //       );
  //     }
  //     return tasks;
  //   }

  async createTask(createTaskDto: CreateTaskDto): Promise<Task> {
    return this.taskRepository.createTask(createTaskDto);
  }

  async getTaskById(id: string): Promise<Task | undefined> {
    const task = await this.taskRepository.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  async deleteTask(id: string): Promise<void> {
    const result = await this.taskRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
  }
  //   updateStatus(id: string, status: TaskStatus): Task | undefined {
  //     const task = this.getTaskById(id);
  //     if (task) {
  //       task.status = status;
  //     }
  //     return task;
  //   }
}
