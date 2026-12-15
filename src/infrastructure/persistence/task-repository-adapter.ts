import type { TaskRepository } from "../../application/ports/out/task-repository";
import type { Task } from "../../domain/entities/task";
import { TaskNotFoundError } from "../../domain/errors/task-errors";
import { Prisma, type PrismaClient } from "../../generated/prisma/client";
import { toDomain, toPersistence } from "../mappers/task-mapper";

export class TaskRepositoryAdapter implements TaskRepository {
	constructor(private readonly prisma: PrismaClient) {}

	async create(task: Task): Promise<Task> {
		const entity = await this.prisma.task.create({
			data: {
				...toPersistence(task),
				userId: task.userId,
			},
		});
		return toDomain(entity);
	}

	async update(task: Task): Promise<Task> {
		if (task.id === null) {
			throw new Error("No se puede actualizar una tarea sin id");
		}

		try {
			const updated = await this.prisma.task.update({
				data: toPersistence(task),
				where: { id: task.id, userId: task.userId },
			});

			return toDomain(updated);
		} catch (err) {
			if (
				err instanceof Prisma.PrismaClientKnownRequestError &&
				err.code === "P2025"
			) {
				throw new TaskNotFoundError();
			}

			throw err;
		}
	}

	async findById(id: number, userId: number): Promise<Task | null> {
		const task = await this.prisma.task.findUnique({
			where: {
				id,
				userId,
			},
		});

		if (!task) {
			return null;
		}

		return toDomain(task);
	}

	async listByUser(
		userId: number,
		filter: { completed?: boolean },
	): Promise<Task[]> {
		const tasks = await this.prisma.task.findMany({
			where: {
				userId,
				completed: filter.completed,
			},
			orderBy: { createdAt: "desc" },
		});

		return tasks.map(toDomain);
	}

	async delete(id: number, userId: number): Promise<boolean> {
		const { count } = await this.prisma.task.deleteMany({
			where: {
				id,
				userId,
			},
		});

		return count > 0;
	}
}
