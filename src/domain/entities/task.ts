import type { TaskTitle } from "../value-objects/task-title";

export interface TaskProps {
	id: number | null;
	userId: number;
	title: TaskTitle;
	description: string | null;
	completed: boolean;
	createdAt: Date;
	updatedAt: Date;
}

export type PersistedTaskProps = Omit<TaskProps, "id"> & {
	id: number;
};

function normalizeDescription(value: string | null | undefined): string | null {
	if (value == null) return null;
	const normalized = value.trim();
	return normalized.length === 0 ? null : normalized;
}

export class Task {
	private constructor(private readonly props: TaskProps) {}

	static create(input: {
		userId: number;
		title: TaskTitle;
		description?: string | null;
	}): Task {
		const now = new Date();

		const task: TaskProps = {
			userId: input.userId,
			title: input.title,
			description: normalizeDescription(input.description),
			id: null,
			completed: false,
			createdAt: now,
			updatedAt: now,
		};

		return new Task(task);
	}

	static fromPersistence(props: PersistedTaskProps): Task {
		return new Task({
			...props,
			description: normalizeDescription(props.description),
		});
	}

	get id(): number | null {
		return this.props.id;
	}
	get userId(): number {
		return this.props.userId;
	}
	get title(): TaskTitle {
		return this.props.title;
	}
	get description(): string | null {
		return this.props.description;
	}
	get completed(): boolean {
		return this.props.completed;
	}
	get createdAt(): Date {
		return this.props.createdAt;
	}
	get updatedAt(): Date {
		return this.props.updatedAt;
	}

	rename(title: TaskTitle): Task {
		return new Task({
			...this.props,
			title,
			updatedAt: new Date(),
		});
	}

	changeDescription(description: string | null): Task {
		return new Task({
			...this.props,
			description: normalizeDescription(description),
			updatedAt: new Date(),
		});
	}

	setCompleted(completed: boolean): Task {
		return new Task({
			...this.props,
			completed,
			updatedAt: new Date(),
		});
	}
}
