import type { Task } from "../../../../domain/entities/task";
import type { AuthenticatedUser } from "../authenticated-user";

export interface CreateTaskInput {
	user: AuthenticatedUser;
	title: string;
	description?: string | null;
}

export interface CreateTaskUseCase {
	execute(input: CreateTaskInput): Promise<Task>;
}
