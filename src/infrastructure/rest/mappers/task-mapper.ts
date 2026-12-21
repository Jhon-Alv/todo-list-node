import type { Task } from "../../../domain/entities/task";

export interface TaskResponse {
	id: number;
	userId: number;
	title: string;
	description: string | null;
	completed: boolean;
	createdAt: string;
	updatedAt: string;
}

export function toTaskResponse(task: Task): TaskResponse {
	if (task.id === null) {
		throw new Error("No se puede presentar una tarea sin id");
	}

	return {
		id: task.id,
		userId: task.userId,
		title: task.title.value,
		description: task.description,
		completed: task.completed,
		createdAt: task.createdAt.toISOString(),
		updatedAt: task.updatedAt.toISOString(),
	};
}
