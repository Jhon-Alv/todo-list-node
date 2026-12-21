import type { Task } from "../../../domain/entities/task";
import type {
	ListTasksInput,
	ListTasksUseCase,
} from "../../ports/in/task/list-tasks";
import type { TaskRepository } from "../../ports/out/task-repository";

export class ListTasks implements ListTasksUseCase {
	constructor(private readonly taskRepository: TaskRepository) {}

	async execute(input: ListTasksInput): Promise<Task[]> {
		const list = await this.taskRepository.listByUser(input.user.userId, {
			completed: input.completed,
		});
		return list;
	}
}
