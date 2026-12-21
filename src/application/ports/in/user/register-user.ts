import type { User } from "../../../../domain/entities/user";

export interface RegisterUserInput {
	email: string;
	password: string;
}

export interface RegisterUserResult {
	user: User;
	token: string;
}

export interface RegisterUserUseCase {
	execute(input: RegisterUserInput): Promise<RegisterUserResult>;
}
