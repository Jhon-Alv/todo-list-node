import type { Task } from "../../../domain/entities/task";

export interface TaskRepository {

  create(task: Task): Promise<Task>;

  update(task: Task): Promise<Task>;

  findById(id: number, userId: number): Promise<Task | null>;

  listByUser(
    userId: number,
    filter: { completed?: boolean }
  ): Promise<Task[]>;

  delete(id: number, userId: number): Promise<boolean>;

}
