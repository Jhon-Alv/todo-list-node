import type { Task } from "../../../domain/entities/task";
import { TaskNotFoundError } from "../../../domain/errors/task-errors";
import { TaskTitle } from "../../../domain/value-objects/task-title";
import type {
	UpdateTaskInput,
	UpdateTaskUseCase,
} from "../../ports/in/task/update-task";
import type { TaskRepository } from "../../ports/out/task-repository";

export class UpdateTask implements UpdateTaskUseCase {
	constructor(private readonly taskRepository: TaskRepository) {}

	async execute(input: UpdateTaskInput): Promise<Task> {
		const found = await this.taskRepository.findById(
			input.id,
			input.user.userId,
		);

		if (!found) throw new TaskNotFoundError();

		let updated = found;

		if (input.title !== undefined)
			updated = updated.rename(TaskTitle.create(input.title));
		if (input.description !== undefined)
			updated = updated.changeDescription(input.description);
		if (input.completed !== undefined)
			updated = updated.setCompleted(input.completed);

		return this.taskRepository.update(updated);
	}
}
