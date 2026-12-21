import type { Task } from "../../../../domain/entities/task";
import type { AuthenticatedUser } from "../authenticated-user";

export interface ListTasksInput {
	user: AuthenticatedUser;
	completed?: boolean;
}

export interface ListTasksUseCase {
	execute(input: ListTasksInput): Promise<Task[]>;
}
