import type { Task } from "../../../domain/entities/task";
import { TaskNotFoundError } from "../../../domain/errors/task-errors";
import type {
	GetTaskInput,
	GetTaskUseCase,
} from "../../ports/in/task/get-task";
import type { TaskRepository } from "../../ports/out/task-repository";

export class GetTask implements GetTaskUseCase {
	constructor(private readonly taskRepository: TaskRepository) {}

	async execute(input: GetTaskInput): Promise<Task> {
		const found = await this.taskRepository.findById(
			input.id,
			input.user.userId,
		);

		if (!found) {
			throw new TaskNotFoundError();
		}

		return found;
	}
}
