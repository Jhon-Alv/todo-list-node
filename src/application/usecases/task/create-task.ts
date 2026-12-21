import { Task } from "../../../domain/entities/task";
import { TaskTitle } from "../../../domain/value-objects/task-title";
import type {
	CreateTaskInput,
	CreateTaskUseCase,
} from "../../ports/in/task/create-task";
import type { TaskRepository } from "../../ports/out/task-repository";

export class CreateTask implements CreateTaskUseCase {
	constructor(private readonly taskRepository: TaskRepository) {}

	async execute(input: CreateTaskInput): Promise<Task> {
		const task: Task = Task.create({
			userId: input.user.userId,
			title: TaskTitle.create(input.title),
			description: input.description,
		});

		const created = await this.taskRepository.create(task);

		return created;
	}
}
