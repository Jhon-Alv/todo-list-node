import { TaskNotFoundError } from "../../../domain/errors/task-errors";
import type {
	DeleteTaskInput,
	DeleteTaskUseCase,
} from "../../ports/in/task/delete-task";
import type { TaskRepository } from "../../ports/out/task-repository";

export class DeleteTask implements DeleteTaskUseCase {
	constructor(private readonly taskRepository: TaskRepository) {}

	async execute(input: DeleteTaskInput): Promise<void> {
		const deleted = await this.taskRepository.delete(
			input.id,
			input.user.userId,
		);

		if (!deleted) {
			throw new TaskNotFoundError();
		}
	}
}
