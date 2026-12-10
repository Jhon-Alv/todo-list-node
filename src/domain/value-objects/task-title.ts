import { InvalidTaskTitleError } from "../errors/validation-errors";

export class TaskTitle {
	static readonly MAX_LENGTH = 200;

	private constructor(private readonly title: string) {}

	static create(input: string): TaskTitle {
		const normalized = input.trim();

		if (normalized.length === 0) {
			throw new InvalidTaskTitleError(`El título no puede estar vacío`);
		}

		if (normalized.length > TaskTitle.MAX_LENGTH) {
			throw new InvalidTaskTitleError(
				`El título no puede superar los ${TaskTitle.MAX_LENGTH} caracteres`,
			);
		}

		return new TaskTitle(normalized);
	}

	static restore(raw: string): TaskTitle {
		const normalized = raw.trim();

		if (normalized.length === 0) {
			throw new Error(`El título no puede estar vacío`);
		}

		return new TaskTitle(normalized);
	}

	get value(): string {
		return this.title;
	}

	equals(taskTitle: TaskTitle): boolean {
		return taskTitle.title === this.title;
	}
}
