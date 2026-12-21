import type { Task } from "../../../../domain/entities/task";
import type { AuthenticatedUser } from "../authenticated-user";

export interface GetTaskInput {
	user: AuthenticatedUser;
	id: number;
}

export interface GetTaskUseCase {
	execute(input: GetTaskInput): Promise<Task>;
}
