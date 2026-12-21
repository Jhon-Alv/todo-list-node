import type { Task } from "../../../../domain/entities/task";
import type { AuthenticatedUser } from "../authenticated-user";

export interface UpdateTaskInput {
	user: AuthenticatedUser;
	id: number;
	title?: string;
	description?: string | null;
	completed?: boolean;
}

export interface UpdateTaskUseCase {
	execute(input: UpdateTaskInput): Promise<Task>;
}
