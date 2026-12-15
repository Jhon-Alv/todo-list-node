import { Task } from "../../domain/entities/task";
import { TaskTitle } from "../../domain/value-objects/task-title";
import type { Task as TaskPrisma } from "../../generated/prisma/client";

export function toDomain(entity: TaskPrisma): Task {
	return Task.fromPersistence({
		id: entity.id,
		userId: entity.userId,
		title: TaskTitle.restore(entity.title),
		description: entity.description,
		completed: entity.completed,
		createdAt: entity.createdAt,
		updatedAt: entity.updatedAt,
	});
}

export function toPersistence(task: Task) {
	return {
		title: task.title.value,
		description: task.description,
		completed: task.completed,
	};
}
