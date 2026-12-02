import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { Task } from './entities/task.entity.js';
import { randomUUID } from 'crypto';

@Injectable()
export class TaskService {

  private taskList: Task[] = [];

  create(createTaskDto: CreateTaskDto) : Task {
    const now = new Date().toISOString();
    const task: Task ={
      id: randomUUID(),
      title: createTaskDto.title,
      description: createTaskDto.description ?? null,
      dueDate: createTaskDto.dueDate ?? null,
      priority: createTaskDto.priority ?? 'Medium',
      done: false,
      createAt: now,
      updateAt: now
    };
    this.taskList.push(task)
    return task;
    // return 'This action adds a new task';
  }

  findAll() {
    return [...this.taskList].sort((a, b) => b.createAt.localeCompare(a.createAt));
  }

  findOne(id: string) : Task {
    const task = this.taskList.find(
      (t) => t.id === id
    );
    if(!task) {
      throw new NotFoundException(`Task dengan id ${id} tidak ditemukan`)
    }

    return task
  }

  update(id: string, updateTaskDto: UpdateTaskDto) : Task {
    const task = this.findOne(id)
    Object.assign(task, updateTaskDto, {updateAt: new Date().toISOString})
    return task;
  }

  remove(id: string) : void {
    const task = this.findOne(id);
    this.taskList = this.taskList.filter((t) => t.id !== task.id)
  }
}
