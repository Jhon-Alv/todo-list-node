import type { Task } from "../../../../domain/entities/task";
import type { AuthenticatedUser } from "../authenticated-user";

export interface ListTasksInput {
	userId: AuthenticatedUser;
	completed?: boolean;
}

export interface ListTaskUseCase {
	execute(input: ListTasksInput): Promise<Task[]>;
}
