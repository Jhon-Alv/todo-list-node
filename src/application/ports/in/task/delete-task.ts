import type { AuthenticatedUser } from "../authenticated-user";

export interface DeleteTaskInput {
	userId: AuthenticatedUser;
	id: number;
}

export interface DeleteTaskUseCase {
	execute(input: DeleteTaskInput): Promise<void>;
}
