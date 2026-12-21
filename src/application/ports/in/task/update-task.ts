import type { Task } from "../../../../domain/entities/task";
import type { AuthenticatedUser } from "../authenticated-user";

export interface UpdateTaskInput {
	userId: AuthenticatedUser;
	id: number;
	title?: string;
	description?: string;
	completed?: boolean;
}

export interface UpdateTaskUseCase {
	execute(input: UpdateTaskInput): Promise<Task>;
}
