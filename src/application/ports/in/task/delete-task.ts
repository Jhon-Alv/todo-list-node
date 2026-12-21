import type { AuthenticatedUser } from "../authenticated-user";

export interface DeleteTaskInput {
	user: AuthenticatedUser;
	id: number;
}

export interface DeleteTaskUseCase {
	execute(input: DeleteTaskInput): Promise<void>;
}
