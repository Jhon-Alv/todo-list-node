import type { User } from "../../../../domain/entities/user";
import type { AuthenticatedUser } from "../authenticated-user";

export interface GetCurrentUserInput {
	user: AuthenticatedUser;
}

export interface GetCurrentUserUseCase {
	execute(input: GetCurrentUserInput): Promise<User>;
}
